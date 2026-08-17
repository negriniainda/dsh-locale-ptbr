// Dev-only smoke test: execute the built bundle against a faithful
// LocaleRuntime-like mock. Covers the two activation paths:
//   1. pt browser  -> auto-activation (and re-apply after the async adopt revert)
//   2. en browser  -> manual selection, then re-apply after the revert that the
//                     official setLocale's rejected settings write causes.
import { readFileSync } from 'node:fs'

const registered = new Map()
let captured = null

globalThis.window = {
  __ModuleLoader__: {
    load(handoff) { captured = handoff },
  },
  navigator: { languages: ['pt-BR', 'en-US'], language: 'pt-BR' },
}

await import('../lib/client.js')

if (!captured) throw new Error('bundle did not call window.__ModuleLoader__.load')
if (captured.id !== '@negriniainda/dsh-locale-ptbr') throw new Error(`unexpected bundle id: ${captured.id}`)

const bundleExports = captured.factory((spec) => ({}))
const { inject, apply } = bundleExports

function makeContext(navigatorLanguages) {
  const events = new Map()
  const ctx = {
    locale: undefined,
    settingsScope: {
      bind({ namespace }) {
        return { getSnapshot: () => ({ value: {} }) } // no explicit preference
      },
    },
    effect(fn) { const d = fn(); return d },
    on(event, handler) {
      if (!events.has(event)) events.set(event, [])
      events.get(event).push(handler)
    },
    emit(event, payload) {
      for (const h of events.get(event) ?? []) h(payload)
    },
  }
  const localeService = {
    snapshot: Object.freeze({
      // Mirror the real runtime's provisional: detectBrowserLocale matches only
      // zh/en on the primary subtag, falling back to zh.
      active: String(navigatorLanguages[0]).toLowerCase().split('-')[0] === 'en' ? 'en' : 'zh',
      locales: [{ id: 'zh', label: '中文' }, { id: 'en', label: 'English' }],
      revision: 0,
    }),
    listeners: new Set(),
    setLocaleCalls: 0,
    publishCalls: 0,
    getLocale() { return this.snapshot },
    register(ns, locale, dict) {
      registered.set(ns, dict)
      return () => registered.delete(ns)
    },
    subscribe(fn) {
      this.listeners.add(fn)
      return () => this.listeners.delete(fn)
    },
    publish(active, localeChanged) {
      this.publishCalls++
      this.snapshot = Object.freeze({
        active,
        locales: this.snapshot.locales,
        revision: this.snapshot.revision + 1,
      })
      if (localeChanged) ctx.emit('locale/change', this.snapshot)
      for (const fn of [...this.listeners]) fn()
    },
    setLocale(id) {
      this.setLocaleCalls++
      if (!this.snapshot.locales.some((l) => l.id === id)) throw new Error(`locale "${id}" is not registered`)
      this.publish(id, true)
    },
  }
  ctx.locale = localeService
  globalThis.window.navigator.languages = navigatorLanguages
  globalThis.window.navigator.language = navigatorLanguages[0]
  return { ctx, localeService }
}

const sleep = () => new Promise((r) => setTimeout(r, 20))

// --- Scenario 1: pt browser, auto-activation + adopt revert ---
{
  const { ctx, localeService } = makeContext(['pt-BR', 'en-US'])
  apply(ctx)
  await sleep()
  const afterBoot = localeService.snapshot.active
  localeService.publish('zh', true) // official adopt reverts to fallback
  await sleep()
  const afterRevert = localeService.snapshot.active
  const s1ok = afterBoot === 'pt-BR' && afterRevert === 'pt-BR' && localeService.setLocaleCalls === 0
  console.log(`scenario 1 (pt browser): boot=${afterBoot} afterRevert=${afterRevert} setLocaleCalls=${localeService.setLocaleCalls} -> ${s1ok ? 'OK' : 'FAIL'}`)
  if (!s1ok) process.exit(1)
}

// --- Scenario 2: en browser, manual selection + revert (the reported bug) ---
{
  const { ctx, localeService } = makeContext(['en-US'])
  apply(ctx)
  await sleep()
  const afterBoot = localeService.snapshot.active // must stay en (no auto-activation)

  // The user selects "Português (Brasil)" from the official Language dropdown,
  // which goes through the official setLocale (this is what causes the doomed
  // settings write and the later revert).
  localeService.setLocale('pt-BR')
  await sleep()
  const afterManualSelect = localeService.snapshot.active

  // The rejected settings write makes the runtime re-read and `adopt` revert
  // back to the browser fallback (en).
  localeService.publish('en', true)
  await sleep()
  const afterRevert = localeService.snapshot.active

  const s2ok =
    afterBoot === 'en' &&
    afterManualSelect === 'pt-BR' &&
    afterRevert === 'pt-BR' &&
    localeService.setLocaleCalls === 1 // only the simulated manual selection; the bundle re-applies via publish()
  console.log(`scenario 2 (en browser): boot=${afterBoot} select=${afterManualSelect} afterRevert=${afterRevert} setLocaleCalls=${localeService.setLocaleCalls} -> ${s2ok ? 'OK' : 'FAIL'}`)
  if (!s2ok) process.exit(1)
}

const ok = inject.length === 2 && registered.size === 28
console.log(`namespaces registered = ${registered.size} -> ${ok ? 'OK' : 'FAIL'}`)
console.log(ok ? '\nSMOKE TEST PASSED' : '\nSMOKE TEST FAILED')
process.exit(ok ? 0 : 1)

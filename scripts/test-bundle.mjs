// Dev-only smoke test: execute the built bundle against a mocked module loader
// and a faithful LocaleRuntime-like mock. Verifies: dictionaries registered,
// pt-BR added as selectable, activation via publish() (NOT setLocale), and
// re-activation after the official runtime's async `adopt` reverts the locale.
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

// Event bus mirroring ctx.on / ctx.emit (cordis).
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

// Faithful LocaleRuntime mock: getLocale() returns the reassignable `snapshot`;
// publish() switches + notifies subscribers + emits locale/change; setLocale()
// validates and delegates to publish (we count it to prove the bundle avoids it).
const localeService = {
  snapshot: Object.freeze({
    active: 'zh',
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
apply(ctx)

await new Promise((r) => setTimeout(r, 20))

console.log('inject =', JSON.stringify(inject))
console.log('namespaces registered =', registered.size)
console.log('after boot -> active =', localeService.snapshot.active, '| publish =', localeService.publishCalls, '| setLocale =', localeService.setLocaleCalls)

// Simulate the official runtime's async adopt() reverting the provisional
// locale back to its zh fallback (this is what used to defeat setLocale()).
localeService.publish('zh', true)
await new Promise((r) => setTimeout(r, 20))

console.log('after adopt revert -> active =', localeService.snapshot.active, '| publish =', localeService.publishCalls, '| setLocale =', localeService.setLocaleCalls)

const ok =
  inject.length === 2 &&
  registered.size === 28 &&
  localeService.snapshot.active === 'pt-BR' &&
  localeService.getLocale().locales.some((l) => l.id === 'pt-BR') &&
  localeService.setLocaleCalls === 0 && // the bundle must NOT use setLocale (would write the rejected preference)
  localeService.publishCalls >= 2

console.log(ok ? '\nSMOKE TEST PASSED' : '\nSMOKE TEST FAILED')
process.exit(ok ? 0 : 1)

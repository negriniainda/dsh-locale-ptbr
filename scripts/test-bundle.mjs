// Dev-only smoke test: execute the built bundle against a mocked module loader
// and a minimal cordis-like context, verifying it registers the dictionaries,
// extends the locale list, and auto-activates pt-BR for a pt browser.
import { readFileSync } from 'node:fs'

const registered = new Map()
let captured = null

// Mock the browser module-system handoff the bundle expects.
globalThis.window = {
  __ModuleLoader__: {
    load(handoff) { captured = handoff },
  },
  navigator: { languages: ['pt-BR', 'en-US'], language: 'pt-BR' },
}

await import('../lib/client.js')

if (!captured) throw new Error('bundle did not call window.__ModuleLoader__.load')
if (captured.id !== '@negriniainda/dsh-locale-ptbr') throw new Error(`unexpected bundle id: ${captured.id}`)

// The bundle factory returns its own internal `module.exports`.
const bundleExports = captured.factory((spec) => ({})) // require stub (unused — self-contained)

const { inject, apply } = bundleExports

console.log('inject =', JSON.stringify(inject))

// Minimal locale service mock, faithful to the real LocaleRuntime: getLocale()
// returns the (reassignable) `snapshot` field, and setLocale validates against
// `snapshot.locales`.
const localeService = {
  snapshot: Object.freeze({
    active: 'zh',
    locales: [{ id: 'zh', label: '中文' }, { id: 'en', label: 'English' }],
    revision: 0,
  }),
  getLocale() { return this.snapshot },
  register(ns, locale, dict) {
    registered.set(ns, dict)
    return () => registered.delete(ns)
  },
  setLocale(id) {
    if (!this.snapshot.locales.some((l) => l.id === id)) throw new Error(`locale "${id}" is not registered`)
    this.snapshot = Object.freeze({
      active: id,
      locales: this.snapshot.locales,
      revision: this.snapshot.revision + 1,
    })
  },
}

const ctx = {
  locale: localeService,
  settingsScope: {
    bind({ namespace }) {
      return { getSnapshot: () => ({ value: {} }) } // no explicit preference
    },
  },
  effect(fn) { const d = fn(); this._d = d; return d },
  on() {},
}

apply(ctx)

// Wait for the queueMicrotask auto-activation to run.
await new Promise((r) => setTimeout(r, 20))

console.log('namespaces registered =', registered.size)
console.log('active locale =', localeService.snapshot.active)
console.log('selectable locales =', JSON.stringify(localeService.getLocale().locales.map((l) => l.id)))

const ok =
  inject.length === 2 &&
  registered.size === 28 &&
  localeService.snapshot.active === 'pt-BR' &&
  localeService.getLocale().locales.some((l) => l.id === 'pt-BR')

console.log(ok ? '\nSMOKE TEST PASSED' : '\nSMOKE TEST FAILED')
process.exit(ok ? 0 : 1)

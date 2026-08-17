import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dicts = (await import('file:///C:/Projects/dsh-locale-ptbr/lib/dicts.js')).dicts

const ROOT = 'C:/Projects/reference/deepseek-harness/packages'
const map = [
  ['client/locale/src/locales/en.ts', 'common'],
  ['client/locale/src/locales/settings.ts', 'settings.locale'],
  ['client/ui-agent-preset/src/client/locales.ts', 'settings.agentPreset'],
  ['client/ui-commands/src/client/locales.ts', 'command'],
  ['client/ui-conversation/src/client/locales.ts', 'conversation'],
  ['extensions/ui-cordis/src/client/locales.ts', 'cordis'],
  ['client/ui-deliverables/src/client/locales.ts', 'deliverables'],
  ['client/ui-goal/src/client/locales.ts', 'goal'],
  ['client/ui-input-trigger/src/client/locales.ts', 'slash.menu'],
  ['client/ui-jobs/src/client/locales.ts', 'job'],
  ['client/ui-message-feedback/src/client/locales.ts', 'feedback'],
  ['client/ui-model-selection/src/client/locales.ts', 'model'],
  ['client/ui-permission-presets/src/client/locales.ts', 'settings.permission'],
  ['client/ui-plan/src/client/locales.ts', 'plan'],
  ['client/ui-settings-general/src/client/locales.ts', 'settings'],
  ['client/ui-settings-models/src/client/locales.ts', 'settings.models'],
  ['client/ui-settings-plugin-inventory/src/client/locales.ts', 'settings.pluginInventory'],
  ['client/ui-settings-plugins/src/client/locales.ts', 'settings.plugins'],
  ['client/ui-sidebar/src/client/locales.ts', 'sidebar'],
  ['client/ui-skill/src/client/locales.ts', 'skill'],
  ['client/ui-subagent/src/client/locales.ts', 'subagent'],
  ['client/ui-theme/src/client/locales.ts', 'settings.theme'],
  ['client/ui-trajectory/src/client/locales.ts', 'trajectory'],
  ['client/ui-user-questions/src/client/locales.ts', 'question'],
  ['client/ui-workflow-run/src/client/locales.ts', 'workflowRun'],
  ['client/ui-workspace/src/client/locales.ts', 'workspace'],
  ['session-query/session-log-export/src/client/locales.ts', 'session-log-download'],
]

// Extract the "en" object body (from `export const en` to matching brace).
function extractEnKeys(src) {
  const start = src.indexOf('export const en')
  if (start < 0) return null
  const bodyStart = src.indexOf('{', start)
  if (bodyStart < 0) return null
  // balanced-brace scan (safe: string values contain no unescaped braces)
  let depth = 0
  let i = bodyStart
  for (; i < src.length; i++) {
    const ch = src[i]
    if (ch === '{') depth++
    else if (ch === '}') { depth--; if (depth === 0) break }
  }
  const body = src.slice(bodyStart + 1, i)
  const keys = new Set()
  const re = /^\s*(?:'([^']+)'|"([^"]+)"|([A-Za-z0-9_$.]+))\s*:/gm
  let m
  while ((m = re.exec(body))) {
    keys.add(m[1] ?? m[2] ?? m[3])
  }
  return keys
}

let fail = false
for (const [rel, ns] of map) {
  const path = join(ROOT, ...rel.split('/'))
  let src
  try { src = readFileSync(path, 'utf8') } catch (e) { console.log('MISSING FILE', rel); fail = true; continue }
  const enKeys = extractEnKeys(src)
  if (!enKeys) { console.log('NO en FOUND', rel); fail = true; continue }
  const myKeys = new Set(Object.keys(dicts[ns] ?? {}))
  const missing = [...enKeys].filter(k => !myKeys.has(k))
  const extra = [...myKeys].filter(k => !enKeys.has(k))
  const status = (missing.length || extra.length) ? 'MISMATCH' : 'ok'
  if (status !== 'ok') fail = true
  console.log(`${status.padEnd(8)} ${ns.padEnd(24)} en=${enKeys.size} mine=${myKeys.size}`)
  if (missing.length) console.log('    missing:', missing.join(', '))
  if (extra.length) console.log('    extra  :', extra.join(', '))
}
// permission.access comes from accessEn in the permission-presets file
{
  const rel = 'client/ui-permission-presets/src/client/locales.ts'
  const src = readFileSync(join(ROOT, ...rel.split('/')), 'utf8')
  const i = src.indexOf('export const accessEn')
  const bodyStart = src.indexOf('{', i)
  let depth = 0, j = bodyStart
  for (; j < src.length; j++) { const ch = src[j]; if (ch === '{') depth++; else if (ch === '}') { depth--; if (depth === 0) break } }
  const body = src.slice(bodyStart + 1, j)
  const keys = new Set()
  const re = /^\s*(?:'([^']+)'|"([^"]+)"|([A-Za-z0-9_$.]+))\s*:/gm
  let m
  while ((m = re.exec(body))) keys.add(m[1] ?? m[2] ?? m[3])
  const my = new Set(Object.keys(dicts['permission.access'] ?? {}))
  const missing = [...keys].filter(k => !my.has(k))
  const extra = [...my].filter(k => !keys.has(k))
  if (missing.length || extra.length) { fail = true; console.log('MISMATCH permission.access'); console.log('    missing:', missing.join(', ')); console.log('    extra  :', extra.join(', ')) }
  else console.log('ok       permission.access')
}
console.log(fail ? '\nRESULT: MISMATCHES FOUND' : '\nRESULT: all namespaces match')

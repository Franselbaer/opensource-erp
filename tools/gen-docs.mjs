#!/usr/bin/env node
// tools/gen-docs.mjs
//
// Erzeugt die Referenz-Dokumentation aus dem Quelltext (ohne Abhängigkeiten):
//
//   docs/api/<modul>.md        Backend-API: Aktionen, Parameter, Beispielaufrufe
//                              (aus den Doc-Blöcken der PHP-Funktionen in backend/api)
//   docs/api/README.md         Übersicht der API-Module mit Dokumentationsgrad
//   docs/frontend/<bereich>.md Vue-Komponenten und Ansichten: Beschreibung, Props,
//                              Events, Slots (aus src/**/*.vue)
//   docs/frontend/README.md    Übersicht der Frontend-Bereiche
//   docs/README.md             Einstiegsseite der Dokumentation (GitHub zeigt sie
//                              beim Öffnen des Ordners docs/ automatisch an)
//
// Aufruf:
//   node tools/gen-docs.mjs                       schreibt docs/README.md (steht im Repository)
//   node tools/gen-docs.mjs --referenz            schreibt zusätzlich docs/api/ und docs/frontend/
//                                                 (Pipeline; diese Seiten stehen nicht im Repository)
//   node tools/gen-docs.mjs [--referenz] --check  schreibt nichts, beendet sich mit 1, wenn die
//                                                 Dateien nicht zum Quelltext passen (für die CI)
//
// Nicht von Hand ändern: die erzeugten Dateien tragen im Kopf einen Hinweis.
// Quellen der Texte sind die Kommentare im Code, bei den Features das Front Matter
// von docs/features/*.md. Eine bessere Doku entsteht, indem man dort schreibt.

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, statSync, rmSync } from 'node:fs'
import { resolve, relative, join, dirname, basename, sep } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const API_DIR = join(ROOT, 'backend', 'api')
const SRC_DIR = join(ROOT, 'src')
const DOCS_DIR = join(ROOT, 'docs')
const CHECK = process.argv.includes('--check')
// Mit --referenz entstehen zusätzlich die Referenzseiten docs/api/ und docs/frontend/ (Pipeline);
// ohne die Option nur die Einstiegsseite docs/README.md, die im Repository steht.
const REFERENZ = process.argv.includes('--referenz')

const HEADER = '<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->\n\n'

/** Beschreibungen der API-Module, die sich nicht aus dem Code ergeben */
const MODULE_INFO = {
  '(root)': 'Anmeldung, Sitzung, Mandanten und Benutzerkonfiguration (Endpunkt `/api/`)',
  lib: 'Gemeinsame Hilfsfunktionen für mehrere Module, nicht direkt aufrufbar',
}

// ---------------------------------------------------------------------------
// Hilfsfunktionen
// ---------------------------------------------------------------------------

function walk(dir, filter, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === 'vendor' || e.name.startsWith('.')) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) walk(p, filter, out)
    else if (filter(p)) out.push(p)
  }
  return out.sort()
}

const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n')
const rel = (p) => relative(ROOT, p).split(sep).join('/')

/** Text für Tabellenzellen: ohne Zeilenumbrüche, Pipes und spitze Klammern maskiert */
function cell(s) {
  return String(s ?? '').trim().replace(/\|/g, '\\|').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n+/g, '<br>')
}

/** Fließtext: spitze Klammern maskieren, damit GitHub nichts als HTML deutet */
function text(s) {
  return String(s ?? '').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function dedent(s) {
  const lines = s.replace(/^\n+|\s+$/g, '').split('\n')
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length)
  const min = indents.length ? Math.min(...indents) : 0
  return lines.map((l) => l.slice(min)).join('\n').trim()
}

function percent(a, b) {
  return b === 0 ? '–' : Math.round((a / b) * 100) + ' %'
}

// ---------------------------------------------------------------------------
// PHP: Funktionen mit Doc-Block aus backend/api
// ---------------------------------------------------------------------------

/** Zerlegt einen Doc-Block in Kurztext, Beschreibung und Tags */
function parseDocBlock(raw) {
  const lines = raw
    .replace(/^\/\*\*/, '')
    .replace(/\*\/$/, '')
    .split('\n')
    .map((l) => l.replace(/^\s*\*\s?/, ''))
  const tags = []
  const prose = []
  let current = null
  for (const line of lines) {
    const m = line.match(/^@(\w+)\s*(.*)$/)
    if (m) {
      current = { tag: m[1], value: m[2] }
      tags.push(current)
    } else if (current) {
      current.value += '\n' + line
    } else {
      prose.push(line)
    }
  }
  for (const t of tags) t.value = t.value.trim()
  const paragraphs = prose.join('\n').trim().split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  return { summary: paragraphs[0] ?? '', description: paragraphs.slice(1).join('\n\n'), tags }
}

/** `$data['kunde']['id']` -> `kunde.id`, `$id` -> `$id` */
function paramLabel(name) {
  const keys = [...name.matchAll(/\[['"]([^'"\]]+)['"]\]/g)].map((k) => k[1])
  return name.startsWith('$data') && keys.length ? keys.join('.') : name
}

function parseParam(value) {
  // @param int $data['kunde']['id'] Beschreibung   |   @param $data   |   @param array $x
  const m = value.match(/^(?:(\S+)\s+)?(\$\w+(?:\[['"][^'"\]]+['"]\])*)\s*([\s\S]*)$/)
  if (!m) return { type: '', name: '', description: value }
  return { type: m[1] ?? '', name: m[2], description: m[3].trim() }
}

function extractFunctions(file) {
  const src = read(file)
  const found = []
  const re = /^function\s+&?(\w+)\s*\(/gm
  const starts = [...src.matchAll(re)]
  starts.forEach((m, i) => {
    const before = src.slice(0, m.index).trimEnd()
    let doc = null
    if (before.endsWith('*/')) {
      const start = before.lastIndexOf('/**')
      if (start >= 0) doc = parseDocBlock(before.slice(start))
    }
    // Schlüssel, die der Funktionskörper aus $data liest
    const body = src.slice(m.index, starts[i + 1]?.index ?? src.length)
    const used = [...new Set([...body.matchAll(/\$data\[\s*['"](\w+)['"]\s*\]/g)].map((k) => k[1]))].sort()
    const documented = new Set((doc?.tags ?? []).filter((x) => x.tag === 'param').map((x) => parseParam(x.value).name.match(/^\$data\[['"](\w+)['"]\]/)?.[1]).filter(Boolean))
    const missing = doc ? used.filter((k) => !documented.has(k)) : []
    found.push({ name: m[1], doc, line: src.slice(0, m.index).split('\n').length, usedKeys: used, missingParams: missing })
  })
  return found
}

/** Dateien, die eine Modul-index.php einbindet (nur diese Funktionen erreicht der Dispatcher) */
function includedFiles(indexFile) {
  if (!existsSync(indexFile)) return null
  const dir = dirname(indexFile)
  const set = new Set()
  const re = /require(?:_once)?\s*\(?\s*__DIR__\s*\.\s*['"]([^'"]+\.php)['"]/g
  let m
  const src = read(indexFile)
  while ((m = re.exec(src))) set.add(resolve(dir, '.' + (m[1].startsWith('/') ? m[1] : '/' + m[1])))
  return set
}

function collectApi() {
  const modules = new Map()
  const add = (name, file, callableSet) => {
    if (!modules.has(name)) modules.set(name, { name, functions: [], hasIndex: callableSet !== null })
    const mod = modules.get(name)
    for (const fn of extractFunctions(file)) {
      mod.functions.push({
        ...fn,
        file: rel(file),
        callable: callableSet === null ? null : callableSet.has(file),
      })
    }
  }

  // Dateien direkt in backend/api gehören zum Endpunkt /api/
  const rootCallable = new Set([...(includedFiles(join(API_DIR, 'inc.php')) ?? []), ...(includedFiles(join(API_DIR, 'index.php')) ?? [])])
  for (const e of readdirSync(API_DIR, { withFileTypes: true })) {
    if (e.isFile() && e.name.endsWith('.php')) add('(root)', join(API_DIR, e.name), rootCallable)
  }
  for (const e of readdirSync(API_DIR, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith('.')) continue
    const dir = join(API_DIR, e.name)
    const callable = includedFiles(join(dir, 'index.php'))
    for (const f of walk(dir, (p) => p.endsWith('.php'))) add(e.name, f, callable)
  }

  for (const mod of modules.values()) {
    mod.functions.sort((a, b) => a.name.localeCompare(b.name) || a.file.localeCompare(b.file))
    mod.documented = mod.functions.filter((f) => f.doc && f.doc.summary).length
    mod.withTest = mod.functions.filter((f) => f.doc && f.doc.tags.some((t) => t.tag === 'testdata')).length
    mod.usesData = mod.functions.filter((f) => f.usedKeys.length).length
    mod.paramsComplete = mod.functions.filter((f) => f.usedKeys.length && f.doc && f.missingParams.length === 0).length
    mod.actions = mod.functions.filter((f) => f.callable === true && !f.name.startsWith('_')).length
  }
  return [...modules.values()].filter((m) => m.functions.length).sort((a, b) => a.name.localeCompare(b.name))
}

function endpoint(mod) {
  return mod.name === '(root)' ? '/api/' : `/api/${mod.name}/`
}

function renderFunction(mod, fn) {
  const out = []
  out.push(`### ${fn.name}`, '')
  if (fn.doc?.summary) out.push(text(fn.doc.summary), '')
  if (fn.doc?.description) out.push(text(fn.doc.description), '')
  const params = (fn.doc?.tags ?? []).filter((t) => t.tag === 'param').map((t) => parseParam(t.value))
  if (params.length) {
    out.push('| Parameter | Typ | Beschreibung |', '|---|---|---|')
    for (const p of params) out.push(`| \`${paramLabel(p.name)}\` | ${cell(p.type)} | ${cell(p.description)} |`)
    out.push('')
  }
  if (fn.missingParams.length) out.push(`**Nicht beschriebene Parameter:** ${fn.missingParams.map((k) => `\`${k}\``).join(', ')}`, '')
  const ret = (fn.doc?.tags ?? []).find((t) => t.tag === 'return')
  if (ret) out.push(`**Rückgabe:** ${text(ret.value).replace(/\n+/g, ' ')}`, '')
  const thr = (fn.doc?.tags ?? []).filter((t) => t.tag === 'throws')
  if (thr.length) out.push(`**Fehler:** ${thr.map((t) => text(t.value).replace(/\n+/g, ' ')).join('; ')}`, '')
  const test = (fn.doc?.tags ?? []).find((t) => t.tag === 'testdata')
  if (test && fn.callable !== false && !fn.name.startsWith('_')) {
    let body
    try {
      body = JSON.stringify({ action: fn.name, ...JSON.parse(test.value) }, null, 2)
    } catch {
      body = test.value
    }
    out.push(`Beispiel (\`POST ${endpoint(mod)}\`):`, '', '```json', body, '```', '')
  }
  out.push(`<sub>Quelle: \`${fn.file}\`, Zeile ${fn.line}</sub>`, '')
  return out
}

function renderApiModule(mod) {
  const isHelper = (f) => f.callable === false || f.name.startsWith('_')
  const actions = mod.functions.filter((f) => !isHelper(f))
  const helpers = mod.functions.filter(isHelper)
  const documented = actions.filter((f) => f.doc?.summary)
  const undocumented = actions.filter((f) => !f.doc?.summary)
  const out = [HEADER + `# API-Modul ${mod.name === '(root)' ? '/api/ (root)' : mod.name}`, '']
  if (MODULE_INFO[mod.name]) out.push(MODULE_INFO[mod.name], '')
  out.push(
    `Endpunkt: \`POST ${endpoint(mod)}\` mit JSON-Körper \`{"action": "<Aktion>", …Parameter}\`. ` +
      'Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. ' +
      'Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.',
    '',
    `${mod.functions.length} Funktionen: ${actions.length} Aktionen (${documented.length} beschrieben)` +
      (helpers.length ? ` und ${helpers.length} Hilfsfunktionen` : '') +
      '.',
    '',
  )
  if (documented.length) {
    out.push('## Aktionen', '', '| Aktion | Beschreibung |', '|---|---|')
    for (const f of documented) out.push(`| [\`${f.name}\`](#${f.name.toLowerCase()}) | ${cell(f.doc.summary.split('\n')[0])} |`)
    out.push('')
    out.push('## Einzelbeschreibungen', '')
    for (const f of documented) out.push(...renderFunction(mod, f))
  }
  if (undocumented.length) {
    out.push('## Ohne Beschreibung', '', 'Diese Funktionen haben noch keinen Doc-Block:', '')
    out.push(undocumented.map((f) => `\`${f.name}\``).join(', '), '')
  }
  if (helpers.length) {
    const docHelpers = helpers.filter((f) => f.doc?.summary)
    out.push(
      '## Hilfsfunktionen',
      '',
      'Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. ' +
        'Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.',
      '',
    )
    if (docHelpers.length) {
      out.push('| Funktion | Beschreibung |', '|---|---|')
      for (const f of docHelpers) out.push(`| \`${f.name}\` | ${cell(f.doc.summary.split('\n')[0])} |`)
      out.push('')
    }
    const plain = helpers.filter((f) => !f.doc?.summary)
    if (plain.length) out.push(`Ohne Beschreibung: ${plain.map((f) => `\`${f.name}\``).join(', ')}`, '')
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n'
}

function renderApiIndex(modules) {
  const total = modules.reduce((s, m) => s + m.functions.length, 0)
  const doc = modules.reduce((s, m) => s + m.documented, 0)
  const out = [HEADER + '# Backend-API', '']
  out.push(
    'Jedes Modul ist ein Ordner unter `backend/api/` und ein Endpunkt `POST /api/<modul>/`. Der Körper ist JSON mit dem Feld `action` (Name der PHP-Funktion) und den Parametern. ' +
      'Der zentrale Dispatcher (`backend/api/api.call.php`) ruft nur im Projekt definierte Funktionen auf und verlangt für jede Aktion außer den öffentlichen eine gültige Sitzung.',
    '',
    'Ablauf eines Aufrufs: siehe [Architektur](../architektur.md).',
    '',
    `Insgesamt ${total} Funktionen in ${modules.length} Modulen, davon ${doc} (${percent(doc, total)}) mit Beschreibung. ` +
      `${modules.reduce((s, m) => s + m.paramsComplete, 0)} von ${modules.reduce((s, m) => s + m.usesData, 0)} Funktionen, die Werte aus \`$data\` lesen, beschreiben alle diese Parameter; ` +
      `${modules.reduce((s, m) => s + m.withTest, 0)} Funktionen haben ein Beispiel (\`@testdata\`).`,
    '',
    '| Modul | Aktionen | Funktionen | mit Beschreibung | Parameter vollständig | mit Beispiel |',
    '|---|--:|--:|--:|--:|--:|',
  )
  for (const m of modules) {
    out.push(`| [${m.name === '(root)' ? '/api/ (root)' : m.name}](${fileName(m.name)}.md) | ${m.hasIndex ? m.actions : '–'} | ${m.functions.length} | ${percent(m.documented, m.functions.length)} | ${percent(m.paramsComplete, m.usesData)} | ${percent(m.withTest, m.functions.length)} |`)
  }
  out.push('')
  return out.join('\n')
}

function fileName(moduleName) {
  return moduleName === '(root)' ? 'root' : moduleName
}

// ---------------------------------------------------------------------------
// Vue: Komponenten und Ansichten aus src
// ---------------------------------------------------------------------------

/** Liefert den Text zwischen der öffnenden Klammer an `start` und ihrer schließenden */
function balanced(src, start) {
  const open = src[start]
  const close = { '{': '}', '[': ']', '(': ')' }[open]
  let depth = 0
  let str = null
  for (let i = start; i < src.length; i++) {
    const c = src[i]
    if (str) {
      if (c === '\\') i++
      else if (c === str) str = null
      continue
    }
    if (c === '"' || c === "'" || c === '`') str = c
    else if (c === '/' && src[i + 1] === '/') i = src.indexOf('\n', i) === -1 ? src.length : src.indexOf('\n', i)
    else if (c === '/' && src[i + 1] === '*') i = src.indexOf('*/', i) + 1
    else if (c === open) depth++
    else if (c === close && --depth === 0) return src.slice(start + 1, i)
  }
  return ''
}

/** Teilt einen Objekt-Rumpf an Kommas der obersten Ebene */
function splitTop(body) {
  const parts = []
  let depth = 0
  let str = null
  let last = 0
  for (let i = 0; i < body.length; i++) {
    const c = body[i]
    if (str) {
      if (c === '\\') i++
      else if (c === str) str = null
      continue
    }
    if (c === '"' || c === "'" || c === '`') str = c
    else if (c === '/' && body[i + 1] === '/') i = body.indexOf('\n', i) === -1 ? body.length : body.indexOf('\n', i)
    else if (c === '/' && body[i + 1] === '*') i = body.indexOf('*/', i) + 1
    else if ('{[('.includes(c)) depth++
    else if ('}])'.includes(c)) depth--
    else if (c === ',' && depth === 0) {
      parts.push(body.slice(last, i))
      last = i + 1
    }
  }
  parts.push(body.slice(last))
  return parts.filter((p) => p.trim())
}

function leadingComment(entry) {
  const lines = []
  let rest = entry.replace(/^\s+/, '')
  for (;;) {
    let m = rest.match(/^\/\*\*?([\s\S]*?)\*\/\s*/)
    if (m) {
      lines.push(m[1].split('\n').map((l) => l.replace(/^\s*\*\s?/, '').trim()).filter(Boolean).join(' '))
      rest = rest.slice(m[0].length)
      continue
    }
    m = rest.match(/^\/\/\s?([^\n]*)\n\s*/)
    if (m) {
      lines.push(m[1].trim())
      rest = rest.slice(m[0].length)
      continue
    }
    break
  }
  return { comment: lines.join(' ').trim(), rest }
}

function parseProps(script) {
  const m = script.match(/defineProps\s*\(\s*([\[{])/)
  if (!m) return []
  const start = script.indexOf(m[1], m.index)
  const body = balanced(script, start)
  if (m[1] === '[') return [...body.matchAll(/['"]([^'"]+)['"]/g)].map((x) => ({ name: x[1], type: '', required: false, default: '', comment: '' }))
  return splitTop(body)
    .map((entry) => {
      const { comment, rest } = leadingComment(entry)
      const key = rest.match(/^['"]?([\w$-]+)['"]?\s*(?::|$)/)
      if (!key) return null
      const value = rest.slice(rest.indexOf(':') + 1).trim()
      const type = (value.match(/type:\s*(\[[^\]]*\]|[A-Za-z]+)/) ?? [, value.match(/^([A-Z][A-Za-z]+)\s*$/)?.[1] ?? ''])[1].replace(/\s+/g, '')
      const def = value.match(/default:\s*([^,}\n]+(?:\([^)]*\))?[^,}\n]*)/)
      return {
        name: key[1],
        type,
        required: /required:\s*true/.test(value),
        default: def ? def[1].trim() : '',
        comment,
      }
    })
    .filter(Boolean)
}

function parseEmits(script) {
  const m = script.match(/defineEmits\s*\(\s*([\[{])/)
  if (!m) return []
  const body = balanced(script, script.indexOf(m[1], m.index))
  if (m[1] === '[') return [...body.matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1])
  return splitTop(body).map((e) => leadingComment(e).rest.match(/^['"]?([\w:-]+)['"]?/)?.[1]).filter(Boolean)
}

function parseVue(file) {
  const src = read(file)
  const head = src.slice(0, src.search(/<template|<script/) >>> 0 || 0)
  const comments = [...head.matchAll(/<!--([\s\S]*?)-->/g)].map((c) => dedent(c[1]))
  const description = comments.find((c) => !/^[\w./-]+\.vue$/.test(c.trim())) ?? ''
  const script = (src.match(/<script[^>]*>([\s\S]*?)<\/script>/) ?? [, ''])[1]
  const template = (src.match(/<template[^>]*>([\s\S]*)<\/template>/) ?? [, ''])[1]
  const slots = [...template.matchAll(/<slot(?:\s+name=["']([^"']+)["'])?/g)].map((s) => s[1] ?? 'default')
  return {
    file: rel(file),
    description,
    props: parseProps(script),
    emits: parseEmits(script),
    slots: [...new Set(slots)].sort(),
  }
}

function areaOf(path) {
  const parts = path.replace(/^src\//, '').split('/')
  return parts.length <= 1 ? 'app' : parts.slice(0, 2).join('-').replace(/\.vue$/, '')
}

function collectVue() {
  const areas = new Map()
  for (const f of walk(SRC_DIR, (p) => p.endsWith('.vue'))) {
    const c = parseVue(f)
    const a = areaOf(c.file)
    if (!areas.has(a)) areas.set(a, [])
    areas.get(a).push(c)
  }
  return new Map([...areas.entries()].sort((a, b) => a[0].localeCompare(b[0])))
}

function renderVueArea(name, comps) {
  const out = [HEADER + `# Frontend: ${name}`, '']
  const described = comps.filter((c) => c.description).length
  out.push(`${comps.length} Dateien, ${described} mit Beschreibung (${percent(described, comps.length)}).`, '')
  out.push('| Datei | Beschreibung |', '|---|---|')
  for (const c of comps) out.push(`| [\`${basename(c.file)}\`](#${anchor(c.file)}) | ${cell(c.description.split('\n')[0] || '–')} |`)
  out.push('')
  for (const c of comps) {
    out.push(`## ${c.file}`, '')
    if (c.description) out.push(text(c.description), '')
    if (c.props.length) {
      out.push('| Prop | Typ | Pflicht | Standard | Beschreibung |', '|---|---|:-:|---|---|')
      for (const p of c.props) out.push(`| \`${p.name}\` | ${cell(p.type)} | ${p.required ? 'ja' : ''} | ${p.default ? '`' + cell(p.default).replace(/`/g, "'") + '`' : ''} | ${cell(p.comment)} |`)
      out.push('')
    }
    if (c.emits.length) out.push(`**Events:** ${c.emits.map((e) => `\`${e}\``).join(', ')}`, '')
    if (c.slots.length) out.push(`**Slots:** ${c.slots.map((e) => `\`${e}\``).join(', ')}`, '')
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n'
}

/** GitHub-Anker einer Überschrift `## pfad/datei.vue` */
function anchor(heading) {
  return heading.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-')
}

function renderVueIndex(areas) {
  const all = [...areas.values()].flat()
  const described = all.filter((c) => c.description).length
  const withProps = all.filter((c) => c.props.length).length
  const out = [HEADER + '# Frontend', '']
  out.push(
    'Das Frontend ist eine Vue-3-Anwendung mit Vuetify, Pinia und Vue Router (Quelltext in `src/`). ' +
      'Diese Seiten beschreiben jede Komponente und Ansicht mit dem Text aus ihrem Kopfkommentar sowie Props, Events und Slots.',
    '',
    `Insgesamt ${all.length} Dateien in ${areas.size} Bereichen, ${described} (${percent(described, all.length)}) mit Beschreibung, ${withProps} mit Props.`,
    '',
    '| Bereich | Dateien | mit Beschreibung | mit Props |',
    '|---|--:|--:|--:|',
  )
  for (const [name, comps] of areas) {
    const d = comps.filter((c) => c.description).length
    out.push(`| [${name}](${name}.md) | ${comps.length} | ${percent(d, comps.length)} | ${comps.filter((c) => c.props.length).length} |`)
  }
  out.push('')
  return out.join('\n')
}

// ---------------------------------------------------------------------------
// Einstiegsseite docs/README.md
// ---------------------------------------------------------------------------

function parseFrontMatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  const meta = {}
  if (!m) return { meta, body: raw }
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_]\w*):\s*(.*)$/)
    if (kv) meta[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '')
  }
  return { meta, body: raw.slice(m[0].length) }
}

function firstHeading(raw) {
  return raw.match(/^#\s+(.+)$/m)?.[1].trim() ?? ''
}

function collectFeatures() {
  const dir = join(DOCS_DIR, 'features')
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md') && f !== 'index.md')
    .sort()
    .map((f) => {
      const raw = read(join(dir, f))
      const { meta, body } = parseFrontMatter(raw)
      const todo = (raw.match(/TODO|FIXME|WIP|TBD/g) ?? []).length
      return { file: f, title: meta.title || firstHeading(body) || f, summary: meta.summary ?? '', group: meta.group ?? '', status: meta.status ?? '', order: Number(meta.order ?? 999), todo, hasMeta: Boolean(meta.title) }
    })
}

function collectGuides() {
  const guides = []
  for (const f of readdirSync(DOCS_DIR).filter((x) => x.endsWith('.md') && x.toLowerCase() !== 'readme.md').sort()) {
    const raw = read(join(DOCS_DIR, f))
    guides.push({ file: f, title: firstHeading(raw) || f })
  }
  return guides
}

function renderDocsReadme(modules, areas, features, guides) {
  const apiTotal = modules.reduce((s, m) => s + m.functions.length, 0)
  const apiDoc = modules.reduce((s, m) => s + m.documented, 0)
  const vue = [...areas.values()].flat()
  const vueDoc = vue.filter((c) => c.description).length
  const out = [HEADER + '# OSERP – Dokumentation', '']
  out.push(
    'OSERP (OpensourceERP) ist ein Web-ERP mit Vue-3-Frontend, PHP-8-Backend und PostgreSQL 16. ' +
      'Diese Seite ist der Einstieg in die Dokumentation. Die Referenzseiten für API und Frontend entstehen aus den Kommentaren im Quelltext (`node tools/gen-docs.mjs --referenz`), ' +
      'die Feature-Beschreibungen sind von Hand geschrieben.',
    '',
    '## Überblick',
    '',
    '```mermaid',
    'flowchart LR',
    '  B[Browser<br/>Vue 3 + Vuetify] -->|statische Dateien| W[Apache<br/>dist/]',
    '  B -->|POST /api/modul/| A[PHP-FPM<br/>backend/api]',
    '  B -.->|Echtzeit /sse/| S[Node.js<br/>SSE-Server]',
    '  A --> D[(PostgreSQL 16<br/>Auth- und Firmen-Datenbank)]',
    '  S --> D',
    '```',
    '',
    'Aufbau und Ablauf eines API-Aufrufs: [Architektur](architektur.md).',
    '',
    '## Erste Schritte',
    '',
    '| Thema | Seite |',
    '|---|---|',
    ...[
      ['Installation auf einem Server', ['install/README.md']],
      ['Betrieb mit Docker', ['docker/README.md', 'docker/SETUP_DEMO.md']],
      ['Entwicklungsumgebung', ['dev/DEVELOPER.md']],
      ['Mitwirken, Richtlinien, CLA', ['CONTRIBUTING.md']],
      ['Pipeline und Rauchtest', ['docs/ci.md']],
      ['Arbeitsweise und Branch-Modell', ['docs/arbeitsweise.md']],
      ['Hinweis zum Fork, Lizenz und Herkunft', ['FORK.md']],
    ]
      .map(([thema, pfade]) => [thema, pfade.filter((p) => existsSync(join(ROOT, p)))])
      .filter(([, pfade]) => pfade.length)
      .map(([thema, pfade]) => `| ${thema} | ${pfade.map((p) => `[${p}](${p.startsWith('docs/') ? p.slice(5) : '../' + p})`).join(', ')} |`),
    '',
  )
  if (guides.length) {
    out.push('## Anleitungen und Konfiguration', '', '| Seite | Titel |', '|---|---|')
    for (const g of guides) out.push(`| [${g.file}](${g.file}) | ${cell(g.title)} |`)
    out.push('')
  }

  out.push('## Referenz', '')
  if (!REFERENZ) {
    out.push(
      'Die Referenz zu API und Frontend wird beim Taggen einer Version in der Pipeline erzeugt (Artefakt `docs-<Tag>` des Workflows „Dokumentation“) und steht nicht im Repository. ' +
        'Lokal entsteht sie mit `node tools/gen-docs.mjs --referenz`.',
      '',
    )
  }
  out.push('| Bereich | Umfang | mit Beschreibung |', '|---|---|--:|')
  out.push(`| [Backend-API](api/README.md) | ${modules.length} Module, ${apiTotal} Funktionen | ${percent(apiDoc, apiTotal)} |`)
  out.push(`| [Frontend](frontend/README.md) | ${areas.size} Bereiche, ${vue.length} Komponenten und Ansichten | ${percent(vueDoc, vue.length)} |`)
  out.push('')
  out.push(
    '```mermaid',
    'pie showData title Backend-Funktionen: Beschreibung vorhanden',
    `  "mit Beschreibung" : ${apiDoc}`,
    `  "ohne Beschreibung" : ${apiTotal - apiDoc}`,
    '```',
    '',
  )

  out.push('## Funktionen von OSERP', '')
  const groups = new Map()
  for (const f of features) {
    const g = f.group || 'Weitere'
    if (!groups.has(g)) groups.set(g, [])
    groups.get(g).push(f)
  }
  for (const [g, list] of [...groups.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    out.push(`### ${text(g)}`, '', '| Funktion | Kurzbeschreibung | Status |', '|---|---|---|')
    for (const f of list.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))) {
      out.push(`| [${cell(f.title)}](features/${f.file}) | ${cell(f.summary)} | ${f.status || '–'} |`)
    }
    out.push('')
  }

  const open = features.filter((f) => f.status && f.status !== 'stable')
  const todos = features.filter((f) => f.todo > 0)
  const thinApi = modules.filter((m) => m.functions.length >= 5 && m.documented / m.functions.length < 0.6)
  out.push('## Offene Punkte der Dokumentation', '', 'Wird bei jedem Lauf aus dem Bestand berechnet.', '')
  if (open.length) out.push(`- Features, die nicht als stabil gelten: ${open.map((f) => `[${cell(f.title)}](features/${f.file}) (${f.status})`).join(', ')}`)
  if (todos.length) out.push(`- Feature-Seiten mit TODO-, WIP- oder TBD-Markern: ${todos.map((f) => `[${cell(f.title)}](features/${f.file}) (${f.todo})`).join(', ')}`)
  const noMeta = features.filter((f) => !f.hasMeta)
  if (noMeta.length) out.push(`- Feature-Seiten ohne Front Matter: ${noMeta.map((f) => `\`${f.file}\``).join(', ')}`)
  if (thinApi.length) out.push(`- API-Module mit weniger als 60 % beschriebenen Funktionen: ${thinApi.map((m) => `[${m.name}](api/${fileName(m.name)}.md) (${percent(m.documented, m.functions.length)})`).join(', ')}`)
  const thinVue = [...areas.entries()].filter(([, c]) => c.length >= 5 && c.filter((x) => x.description).length / c.length < 0.6)
  if (thinVue.length) out.push(`- Frontend-Bereiche mit weniger als 60 % beschriebenen Dateien: ${thinVue.map(([n, c]) => `[${n}](frontend/${n}.md) (${percent(c.filter((x) => x.description).length, c.length)})`).join(', ')}`)
  out.push('')
  const md = out.join('\n')
  // Ohne Referenzseiten würden Links auf docs/api/ und docs/frontend/ ins Leere führen
  return REFERENZ ? md : md.replace(/\[([^\]]+)\]\((?:api|frontend)\/[^)]*\)/g, '$1')
}

// ---------------------------------------------------------------------------
// Ausgabe
// ---------------------------------------------------------------------------

function build() {
  const files = new Map()
  const modules = collectApi()
  const areas = collectVue()
  if (REFERENZ) {
    files.set('docs/api/README.md', renderApiIndex(modules))
    for (const m of modules) files.set(`docs/api/${fileName(m.name)}.md`, renderApiModule(m))
    files.set('docs/frontend/README.md', renderVueIndex(areas))
    for (const [name, comps] of areas) files.set(`docs/frontend/${name}.md`, renderVueArea(name, comps))
  }
  files.set('docs/README.md', renderDocsReadme(modules, areas, collectFeatures(), collectGuides()))
  return { files, modules, areas }
}

function existingGenerated() {
  const found = []
  if (!REFERENZ) return found
  for (const dir of ['api', 'frontend']) {
    const d = join(DOCS_DIR, dir)
    if (existsSync(d)) for (const f of readdirSync(d)) if (f.endsWith('.md')) found.push(`docs/${dir}/${f}`)
  }
  return found
}

const { files, modules, areas } = build()

if (CHECK) {
  const problems = []
  for (const [path, content] of files) {
    const abs = join(ROOT, path)
    if (!existsSync(abs)) problems.push(`fehlt:         ${path}`)
    else if (read(abs) !== content) problems.push(`veraltet:      ${path}`)
  }
  for (const path of existingGenerated()) if (!files.has(path)) problems.push(`überflüssig:   ${path}`)
  if (problems.length) {
    console.error(problems.join('\n'))
    console.error(`\n${problems.length} Datei(en) passen nicht zum Quelltext. Mit "node tools/gen-docs.mjs" neu erzeugen und einchecken.`)
    process.exit(1)
  }
  console.log(`Dokumentation aktuell (${files.size} Dateien).`)
} else {
  for (const path of existingGenerated()) if (!files.has(path)) rmSync(join(ROOT, path))
  for (const [path, content] of files) {
    const abs = join(ROOT, path)
    mkdirSync(dirname(abs), { recursive: true })
    writeFileSync(abs, content)
  }
  const fn = modules.reduce((s, m) => s + m.functions.length, 0)
  const doc = modules.reduce((s, m) => s + m.documented, 0)
  const vue = [...areas.values()].flat()
  console.log(`${files.size} Dateien geschrieben: ${modules.length} API-Module (${fn} Funktionen, ${doc} beschrieben), ${areas.size} Frontend-Bereiche (${vue.length} Dateien, ${vue.filter((c) => c.description).length} beschrieben).`)
}

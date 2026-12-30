import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const legacy = new Map([
  ['x.ai', 'xai'], ['mistral.ai', 'mistral'], ['opencode.ai', 'opencode'],
  ['runwayml', 'runway'], ['together.ai', 'together'], ['linear.app', 'linear'],
])

export function pagePlan(args) {
  const { positionals, values } = parseArgs({ args, allowPositionals: true, options: {
    integration: { type: 'boolean' }, pair: { type: 'boolean' }, capture: { type: 'boolean' },
  } })
  const { integration, pair, capture } = values
  if (integration && (positionals.length || pair || capture)) throw Error('Integration takes no page IDs or flags')
  if (!integration && !positionals.length) throw Error('Pass one or more page IDs, e.g. npm run test:pages -- shopify')
  if (pair && capture) throw Error('Capture requires the gallery or enterprise checks')

  const catalog = readFileSync('examples/gallery/catalog.js', 'utf8')
  const gallery = JSON.parse(catalog.slice(catalog.indexOf('['))).map(item => item.id)
  const enterprise = readdirSync('enterprise').filter(id => existsSync('enterprise/' + id + '/example.js'))
  const ids = integration ? [...gallery, ...enterprise] : [...new Set(positionals)]
  const journeys = [], routes = [], workflows = [], pairs = []
  for (const id of ids) {
    if (enterprise.includes(id) && !pair) {
      workflows.push(id)
      continue
    }
    if (!gallery.includes(id)) throw Error('Unknown gallery page ' + id)
    if (existsSync('examples/gallery/journeys/' + id + '.js')) journeys.push(id)
    else routes.push(id)
    const alias = legacy.get(id) ?? id
    const test = id === 'linear.app' ? id : alias
    if (existsSync('tests/' + test + '.mjs')) {
      const exporter = existsSync('scripts/' + alias + '-offline.mjs') ? alias : 'workspace'
      pairs.push({ id, test, exporter })
    } else if (pair) throw Error('No standalone check for ' + id)
  }
  return { integration, pair, ids, journeys, routes, workflows, pairs }
}

// Direct checks and integration keep the catalog-wide assertions.
export let selectedIds = null
export const includesPage = id => !selectedIds || selectedIds.includes(id)
export function selectPages(ids) {
  selectedIds = ids
}

// Keep candidate screenshots in memory until every selected check has passed.
const pending = new Map()
export function saveCapture(path, bytes) {
  if (selectedIds) pending.set(path, bytes)
  else writeFileSync(path, bytes)
}
export function publishCaptures() {
  for (const [path, bytes] of pending) writeFileSync(path, bytes)
  pending.clear()
}

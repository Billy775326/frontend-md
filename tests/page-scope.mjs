import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { pagePlan } from '../scripts/page-scope.mjs'

for (const args of [[], ['--capture'], ['nike', 'missing'], ['--integration', 'nike'],
  ['--integration', '--capture'], ['--pair', '--capture', 'nike'], ['--pair', 'scan']]) {
  assert.throws(() => pagePlan(args), args.join(' '))
}
const plan = pagePlan(['shopify', 'shopify', 'ibm', 'scan', '--capture'])
assert.deepEqual(plan.routes, ['shopify'])
assert.deepEqual(plan.journeys, ['ibm'])
assert.deepEqual(plan.workflows, ['scan'])
assert.deepEqual(plan.pairs.map(item => item.id), ['shopify', 'ibm'])
const full = pagePlan(['--integration'])
// An omitted test must not silently turn an offline pair into a gallery-only check.
assert.deepEqual(full.pairs.map(({id})=>id),full.ids.filter(id=>!full.workflows.includes(id)))
const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'))
const commands = Object.values(scripts).filter(cmd => cmd.startsWith('node scripts/check-pages.mjs --pair '))
assert.deepEqual(commands.map(cmd => cmd.split(' ').at(-1)).sort(), full.pairs.map(item => item.id).sort())
for (const { id, test, exporter } of full.pairs) {
  assert(existsSync('scripts/' + exporter + '-offline.mjs'), id)
  assert(existsSync('tests/' + test + '.mjs'), id)
}
console.log('Page selection and standalone commands agree')

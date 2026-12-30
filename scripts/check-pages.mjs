import { withBrowser } from './browser.mjs'
import { pagePlan, selectPages, publishCaptures } from './page-scope.mjs'
import { exportWorkspace } from './workspace-offline.mjs'

const plan = pagePlan(process.argv.slice(2))
if (!plan.integration) {
  selectPages(plan.ids)
  console.log('Checking', plan.ids.join(', '))
}
await withBrowser(async () => {
  if (plan.integration) {
    await import('../tests/navigation.mjs')
    await import('../tests/queue.mjs')
  }
  if (!plan.pair) {
    if (plan.journeys.length) await import('../tests/journeys.mjs')
    if (plan.routes.length) await import('../tests/routes.mjs')
    if (plan.integration) await import('./gallery-docs.mjs')
    if (plan.journeys.length || plan.routes.length) await import('../tests/gallery.mjs')
    if (plan.workflows.length) await import('../tests/enterprise.mjs')
  }
  for (const { id, exporter, test } of plan.pairs) {
    if (exporter === 'workspace') await exportWorkspace(id)
    else await import('./' + exporter + '-offline.mjs')
    await import('../tests/' + test + '.mjs')
  }
})
publishCaptures()

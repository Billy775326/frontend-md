import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'databricks',selector:'.db-lineage',controls:'button,.db-chain,.db-record,.db-jobs,pre,.decision-note',
  guide:'Data catalogue',back:'Back to lineage',entries:['Dataset','Owner','Schedule'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  async function record(id,job,revision=8) {
    assert.equal(await get('.db-record h3').innerText(),id)
    assert.equal(await get('[aria-current]').innerText(),id)
    assert.equal(await get('[aria-pressed=true]').getAttribute('data-snapshot'),String(revision))
    assert.equal(await get('.db-heading strong').innerText(),'Upstream from sales_daily · v'+revision)
    assert.equal(await get('.db-record small').last().innerText(),job?'Job '+job:'Report output')
    await fits()
  }
  await record('clean_orders · v4',28)
  await act('Trace upstream')
  await record('orders_raw · v2',12)
  assert(await focused('[data-next]'))
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/15,540 orders.+15,000 orders/)
    await act('Show job path')
    assert.deepEqual(await get('pre').allInnerTexts(),['orders_raw@v2 → 12 → clean_orders@v4','clean_orders@v4 → 28 → sales_daily@v8'])
    assert(await focused('[data-alternate]'))
    await act('Hide job path')
    await get('[data-alternate]').press('Enter')
  }
  await act('Back to clean_orders · v4')
  await record('clean_orders · v4',28)
  assert(!(await get('.db-trace:not(.db-heading)').innerText()).includes('orders_raw'))
  await act('Trace upstream')
  await act('Trace upstream')
  await record('batch_0418 · v1',6)
  if (ux) {
    await act('2 middle datasets')
    assert.equal(await get('[data-hop]').count(),3)
    await act('Collapse middle')
    assert.equal(await get('[data-hop]').count(),1)
    await act('2 middle datasets')
    await page.keyboard.press('Escape')
    assert(await focused('[data-middle]'))
    if (width===390&&!gallery) {
      for (const w of [741,740,511,510,390]) {
        await page.setViewportSize({width:w,height:785})
        await fits()
      }
      await page.evaluate(()=>scrollTo(0,document.body.scrollHeight))
      assert.equal(Math.round((await get('.db-heading').boundingBox()).y),0)
      await page.setViewportSize({width:390,height:400})
      assert.equal(await get('.db-heading').evaluate(el=>getComputedStyle(el).position),'static')
      await page.setViewportSize({width:390,height:785})
    }
  }
  await act('Check source access')
  assert(await focused('[data-dismiss]'))
  await record('batch_0418 · v1',6)
  assert.equal(await get('[data-next]').count(),0)
  await act('Data catalogue')
  await page.keyboard.press('Escape')
  assert.match(await get('[role=alert]').innerText(),/Access stops at batch_0418/)
  await act('Stay on this batch')
  await act('Check source access')
  await page.keyboard.press('Escape')
  assert(await focused('[data-next]'))
  if (ux) await act('2 middle datasets')
  await act('Return to orders_raw · v2')
  await record('orders_raw · v2',12)
  await act('Return to clean_orders · v4')
  await record('clean_orders · v4',28)
  await act('Return to sales_daily · v8')
  await record('sales_daily · v8',0)
  await act('Inspect clean orders')
  await act('sales_daily · v7')
  await record('clean_orders · v3',26,7)
  assert.equal(await get('pre').count(),0)
  await act('Trace upstream')
  await record('orders_raw · v1',11,7)
  if (ux) {
    await act('Show job path')
    assert.match(await get('.db-jobs').innerText(),/orders_raw@v1 → 11 → clean_orders@v3/)
    assert(!(await get('.db-jobs').innerText()).includes('v4'))
  }
  await act('Trace upstream')
  await record('batch_0417 · v1',5,7)
  await act('Back to orders_raw · v1')
  await act('Back to clean_orders · v3')
  await act('Back to sales_daily · v7')
  await record('sales_daily · v7',0,7)
  await act('sales_daily · v8')
  await record('clean_orders · v4',28)
})

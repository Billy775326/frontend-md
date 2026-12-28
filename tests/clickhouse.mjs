import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'clickhouse',selector:'.ch-log',controls:'button,.ch-grid,.ch-sql,.ch-bars,pre,.ch-meter',
  guide:'Query window',back:'Back to queries',entries:['Source','Duration','Volume'],
},async ({page,get,act,focused,fits,gallery,ux,width})=>{
  const filter = get('[data-filter]')
  const rows = get('[data-query]')
  const comparison = get('#ch-comparison')
  async function inspect(id,sql,historical=false) {
    assert.equal(await get('.ch-sql strong').first().innerText(),(historical?'Historical ':'Selected ')+id)
    assert((await get('pre').innerText()).includes(sql))
    assert.deepEqual(await get('[data-query][aria-pressed=true]').evaluateAll(list=>list.map(b=>b.dataset.query)),historical?[]:[id])
    if (historical&&ux) assert(await get('[data-alternate]').isDisabled())
    await fits()
  }
  await inspect('q71','uniqExact')
  assert(await get('[data-clear]').isDisabled())
  assert.equal(await get('.ch-stat b').innerText(),'2.1 s')
  await act('Sort by rows')
  assert(await focused('[data-sort]'))
  assert.equal(await get('.ch-stat b').innerText(),'98 M')
  assert.equal(await rows.first().getAttribute('data-query'),'q93')
  await inspect('q71','uniqExact')
  if (ux) {
    const metrics = await get('[data-query=q93] i').evaluateAll(list=>list.map(el=>el.offsetWidth))
    assert(metrics[0]<metrics[1])
    await act('Compare with q93')
    assert(await focused('[data-alternate]'))
    assert.match(await comparison.innerText(),/67 M more rows\s+1.7 s faster/)
    await act('Query window')
    await page.keyboard.press('Escape')
    if (gallery) {
      await page.click('#before')
      assert.equal(await comparison.count(),0)
      await page.click('#after')
    }
    if (width===390&&!gallery) for (const w of [876,875,521,520,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  await act('Sort by time')
  await inspect('q71','uniqExact')
  if (ux) {
    assert.match(await comparison.innerText(),/q93 vs q71/)
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await comparison.count(),0)
    await get('[data-alternate]').press('Enter')
  }
  await act('Last 15 min')
  assert.equal(await rows.count(),2)
  assert.equal(await comparison.count(),0)
  await inspect('q71','uniqExact',true)
  await act('Last 60 min')
  await inspect('q71','uniqExact',true)
  await act('Inspect q93')
  await inspect('q93','sum(bytes)')
  if (ux) {
    await act('Compare with q71')
    assert.match(await comparison.innerText(),/67 M fewer rows\s+1.7 s slower/)
    await act('Close query comparison')
  }
  await filter.pressSequentially('Q93')
  assert(await focused('[data-filter]'))
  assert.equal(await rows.count(),1)
  if (ux) assert(await get('[data-alternate]').isDisabled())
  await filter.press('Escape')
  assert.equal(await filter.inputValue(),'')
  await inspect('q93','sum(bytes)')
  await filter.fill('q58')
  await inspect('q93','sum(bytes)',true)
  await act('Inspect q58')
  await act('Clear')
  assert(await focused('[data-filter]'))
  await inspect('q58','sum(amount)')
  await act('Inspect q12')
  await inspect('q12','countIf')
  await act('Last 1 min')
  assert.equal(await rows.count(),0)
  assert.equal(await get('.ch-stat b').innerText(),'—')
  await act('Show all reads')
  await inspect('q12','countIf',true)
  await filter.fill('<b>this is a long ID</b>')
  assert.equal(await rows.count(),0)
  await act('Show all reads')
  assert.equal(await filter.inputValue(),'')
  assert.equal(await rows.count(),4)
  await get('[data-query=q71]').press('Enter')
  await inspect('q71','uniqExact')
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'snowflake',selector:'.sf-usage',controls:'button,.sf-chart,.sf-panel,.sf-jobs,.sf-days,.sf-bucket,.sf-detail',
  guide:'Metering',back:'Back to usage',entries:['Warehouse','Time zone','Units'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  async function checkJob(id,units,parts) {
    assert.equal(await get('[data-job][aria-pressed=true]').getAttribute('data-job'),String(id))
    assert.match(await get('.sf-detail h3').innerText(),new RegExp('job '+id+' · '+units+' units'))
    assert.deepEqual(await get('.sf-bucket small').allInnerTexts(),parts.map((n,i)=>n+' of '+[2,9,7][i]))
    assert.equal(parts.reduce((a,b)=>a+b),units)
    assert.deepEqual(await get('.sf-bucket b').allInnerTexts(),['2 units','9 units','7 units'])
    await fits()
  }
  async function importJob(local) {
    await checkJob(918,6,[0,3,3])
    assert.equal(await get('.sf-detail p').innerText(),local?
      'May 03 07:45 — May 03 08:15 UTC+08':'May 02 23:45 — May 03 00:15 UTC')
    assert.deepEqual(await get('.sf-bucket span').allTextContents(),local?
      ['May 3 06:00','May 3 07:00','May 3 08:00']:['May 2 22:00','May 2 23:00','May 3 00:00'])
    if (ux) assert.deepEqual(await get('.sf-days b').allInnerTexts(),local?
      ['May 03 · 6 units']:['May 02 · 3 units','May 03 · 3 units'])
  }
  await act('Inspect spike')
  await importJob(false)
  if (ux) {
    await act('Use UTC+08')
    await importJob(true)
    await act('Simulate offset failure')
    await importJob(false)
    assert.match(await get('.sf-test span').innerText(),/unavailable/)
    await act('Metering')
    await page.keyboard.press('Escape')
    await act('Retry UTC+08')
    assert(await focused('[data-zone]'))
    await importJob(true)
    await get('[data-alternate]').press('Enter')
    await importJob(false)
  }
  await act('Refresh 916')
  await checkJob(916,2,[2,0,0])
  await act('Transform 917')
  await checkJob(917,6,[0,6,0])
  await act('Index 919')
  await checkJob(919,4,[0,0,4])
  if (ux) {
    await act('Use UTC+08')
    await checkJob(919,4,[0,0,4])
    assert.match(await get('.sf-detail p').innerText(),/08:15 — May 03 09:00 UTC\+08/)
    await act('Return to UTC')
  }
  await act('Import 918')
  await importJob(false)
  if (width===390&&!gallery) for (const w of [721,720,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Overview')
  assert.equal(await get('.sf-jobs').count(),0)
  await get('[data-inspect]').press('Enter')
  await page.keyboard.press('Escape')
  assert(await focused('[data-inspect]'))
  assert.equal(await get('[data-inspect]').getAttribute('aria-expanded'),'false')
})

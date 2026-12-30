import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'palantir',selector:'.dock-case',guide:'Shipment',back:'Back to case',
  entries:['Origin','Destination','Responsibility'],
  controls:'button,h2,.dock-actions,.dock-detail,.dock-row,.dock-owner,.decision-note,li',
},async ({page,get,hit,act,focused,fits,ux,gallery})=>{
  await act('Trace the scans')
  assert(await focused('.dock-row:first-child h3'))
  const owner = async name=>assert.equal(await get('.dock-owner').textContent(),'Owner · '+name+'　 /　 Open · 12 unmatched')
  const scans = async ()=>{
    assert.deepEqual(await get('time').allTextContents(),['08:14','08:20'])
    assert.deepEqual(await get('[data-scan] strong').allTextContents(),['80 loaded','68 received'])
    assert.equal(await get('.matched').count(),68)
    assert.equal(await get('.missing').count(),12)
  }
  await scans()
  await owner('Intake')
  for (const i of [0,1]) {
    await hit(get('[data-scan="'+i+'"]'))
    assert(await get('#record-'+i).isVisible())
    assert.match(await get('#record-'+i).innerText(),i?/402 .*R-19/:/402 .*L-17/)
  }
  await fits()
  if (ux) {
    await act('Prepare handoff')
    await act('Simulate reassignment')
    assert(await get('[data-simulate]').isDisabled())
    await act('Assign to operations')
    assert.match(await get('[role=alert]').innerText(),/Assignment blocked/)
    assert(await get('[data-transfer]').isDisabled())
    assert(await focused('[data-reload]'))
    assert.equal(await get('.dock-log li').count(),1)
    await fits()
    if (gallery) {
      await page.click('#before')
      assert(await get('[data-reload]').isVisible())
      await page.click('#after')
    }
    await act('Refresh owner')
    await owner('Audit')
    assert(await focused('[data-transfer]'))
    assert.equal(await get('.dock-log li').count(),2)
    assert.equal(await get('[role=alert]').innerText(),'')
  }
  await act('Assign to operations')
  await owner('Operations')
  await scans()
  await act('Return to intake')
  await owner('Intake')
  await scans()
  if (ux) {
    assert.deepEqual(await get('.dock-log li').allTextContents(),['Intake','Audit','Operations','Intake']
      .map((owner,i)=>'Case 402 · Revision '+(i+1)+' · '+owner))
    assert.match(await get('.decision-note').innerText(),/80 − 68 = 12/)
    await act('Close summary')
    assert(!await get('.decision-note').isVisible())
  }
  assert.equal(await get('.dock-detail:visible').count(),2)
  await get('[data-scan="0"]').press('Enter')
  await hit(get('[data-scan="1"]'))
  assert.equal(await get('.dock-detail:visible').count(),0)
})

import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'mckinsey',selector:'.workforce-study',guide:'Methodology',back:'Back to exhibit',
  entries:['Window','Groups','Source'],
  controls:'button,table,th,td,.study-actions,.study-result,.study-row,.decision-note,h2,h3,h4',
},async ({page,get,hit,act,focused,fits,ux,touch})=>{
  const verifyCsv = async (quarter,rows)=>{
    const [download] = await Promise.all([page.waitForEvent('download'),hit(get('a'))])
    assert.equal(download.suggestedFilename(),'exhibit-03-'+quarter+'.csv')
    const csv = await readFile(await download.path(),'utf8')
    assert.deepEqual(csv.split('\r\n'),['Quarter,Sample,Arrangement,Share (%)'+(ux && quarter!=='Q3'?',Teams':''),...rows])
    await download.delete()
  }
  const share = async values=>assert.deepEqual(await get('.study-row b').allTextContents(),values)
  await share(['48%','32%','20%'])
  if (ux && !touch) await act('Show team counts')
  await act('View exhibit data')
  assert(await focused('caption'))
  await verifyCsv('Q2',ux?['Q2,100,Hybrid,48,48','Q2,100,On-site,32,32','Q2,100,Remote,20,20']:
    ['Q2,100,Hybrid,48','Q2,100,On-site,32','Q2,100,Remote,20'])
  await act('Q1')
  assert.match(await get('.study-base').innerText(),/Q1 · 80 teams/)
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/34 hybrid teams/)
    assert.deepEqual(await get('td').allTextContents(),['42.5%','34','33.75%','27','23.75%','19'])
  }
  await verifyCsv('Q1',ux?['Q1,80,Hybrid,42.5,34','Q1,80,On-site,33.75,27','Q1,80,Remote,23.75,19']:
    ['Q1,80,Hybrid,42.5','Q1,80,On-site,33.75','Q1,80,Remote,23.75'])
  await fits()
  await act('Return to chart')
  assert(await focused('h3'))
  await share(['42.5%','33.75%','23.75%'])
  await act('Q3')
  if (ux) {
    assert(await get('[data-alternate]').isDisabled())
    assert.match(await get('.decision-note').innerText(),/counts unavailable/)
  }
  await share(['51%','28%','21%'])
  await act('View exhibit data')
  assert.deepEqual(await get('td').allTextContents(),['51%','28%','21%'])
  await verifyCsv('Q3',['Q3,Unpublished,Hybrid,51','Q3,Unpublished,On-site,28','Q3,Unpublished,Remote,21'])
  await page.keyboard.press('Escape')
  assert(await focused('h3'))
  if (touch) await act('Q2')
  else await get('[data-quarter=Q2]').press('Enter')
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/48 hybrid teams/)
    await act('Hide counts')
    assert(!await get('.decision-note').isVisible())
    await act('View exhibit data')
    assert.equal(await get('thead th').count(),2)
    await act('Return to chart')
  }
  await share(['48%','32%','20%'])
  assert(!await get('a').isVisible())
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'vodafone',selector:'.mobile-balance',guide:'Plan details',back:'Back to allowances',
  entries:['Data','Calls','Roaming'],
  controls:'button,.mobile-switch,.mobile-log,.decision-note,.mobile-value,.mobile-period,[data-service]',
},async ({get,act,fits,ux,focused,touch})=>{
  const check = async may=>{
    const reset = may?'Resets June 1':'Resets May 1'
    const values = may?['18 GB left','88 min left','5 GB left']:['4 GB left','40 min left','1 GB left']
    assert.deepEqual(await get('.mobile-value strong').allTextContents(),values)
    assert.deepEqual(await get('[role=meter]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-valuetext'))),values)
    assert.deepEqual(await get('.mobile-value div:last-child').allTextContents(),[reset,reset,reset])
  }
  const differences = async sign=>assert.deepEqual(await get('.decision-note b').allTextContents(),
    ['14 GB','48 min','4 GB'].map(s=>sign+s))
  const services = ['data','calls','roaming']
  const totals = async expected=>assert.deepEqual(await get('.mobile-log div:last-child b').allTextContents(),expected)
  await check(false)
  for (const service of services) {
    await act('View '+service+' usage')
    assert.equal(await get('[data-breakdown='+service+']').getAttribute('aria-expanded'),'true')
    assert(await get('#mobile-'+service).isVisible())
  }
  await totals(['16 GB','60 min','4 GB'])
  if (ux) {
    await act('Compare cycles')
    await differences('−')
  }
  if (touch) await act('May cycle')
  else await get('[data-cycle="1"]').press('Enter')
  await check(true)
  await totals(['2 GB','12 min','0 GB'])
  await fits()
  if (ux) {
    await differences('+')
    await act('Simulate roaming delay')
    assert.equal(await get('[role=meter]').count(),2)
    assert.equal(await get('[data-service=roaming] strong').innerText(),'Unavailable')
    assert.match(await get('#mobile-roaming').innerText(),/No verified usage for May/)
    assert.deepEqual(await get('.decision-note b').allTextContents(),['+14 GB','+48 min'])
    await fits()
    await act('April cycle')
    await check(false)
    assert.match(await get('[data-service=roaming] .decision-note').innerText(),/May reading pending/)
    await act('Retry May reading')
    assert(await focused('[data-lag]'))
    await differences('−')
    await act('Simulate roaming delay')
    await act('May cycle')
    assert.match(await get('[data-service=roaming] .decision-note').innerText(),/April reading pending/)
    await act('Retry April reading')
    await check(true)
    await differences('+')
    await act('Single cycle')
    assert.equal(await get('.decision-note:visible').count(),0)
  }
  for (const service of services) {
    await act('Hide '+service+' usage')
    assert(!await get('#mobile-'+service).isVisible())
  }
  await act('April cycle')
  await check(false)
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'resend',selector:'.re-mail',controls:'button,.re-trail,.re-envelope,.re-address,.re-scope,.re-sim,.re-trail li',
  guide:'Message details',back:'Back to events',entries:['Subject','Recipients','Channel'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const history = get('.re-trail li')
  async function verify(status,n) {
    assert.deepEqual(await get('[data-status]').allTextContents(),['Delivered',status])
    assert.deepEqual(await get('.re-address small').allTextContents(),['1 attempt · #88-a-1',n===1?'1 attempt · #88-b-1':'2 attempts · #88-b-2'])
    assert.equal(await get('[data-retry]').count(),status==='Bounced'?1:0)
    await fits()
  }
  for (const filter of ['a','b','all']) {
    await act(filter==='all'?'All events':filter+'@example.org')
    assert.equal(await get('[data-log][aria-pressed=true]').getAttribute('data-log'),filter)
    assert.equal(await history.count(),filter==='all'?4:2)
    if (filter!=='all') assert.deepEqual(await history.locator('small').allTextContents(),Array(2).fill(filter+'@example.org'))
  }
  if (ux) {
    await act('Preview retry list')
    assert.equal(await get('.re-scope p').innerText(),'1 eligible · b@example.org')
    await act('Close list')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await get('.re-scope').count(),0)
    await act('Preview retry list')
  }
  await act('Receive late delivery')
  await verify('Delivered',1)
  if (ux) {
    assert.equal(await get('.re-scope p').innerText(),'0 eligible · All delivered')
    await act('Trace #88-b-1')
    assert.equal(await history.count(),3)
    await act('Back to recipients')
    assert(await focused('[data-inspect]'))
  }
  await act('Replay receipt')
  assert.equal(await history.count(),5)
  await act('Reset example')
  await verify('Bounced',1)
  await act('a@example.org')
  if (ux) await act('Preview retry list')
  await act('Lose acknowledgment')
  await act('Keep acknowledgment')
  await act('Lose acknowledgment')
  await act('Retry failed recipient')
  await verify('Unknown',2)
  assert(await focused('[data-check]'))
  assert.equal(await history.count(),2)
  if (ux) {
    assert.match(await get('.re-scope p').innerText(),/0 eligible/)
    await act('Trace #88-b-2')
    assert(await focused('[data-return-log]'))
    assert.deepEqual(await history.locator('b').allTextContents(),['Acknowledgment lost · #88-b-2'])
    await page.keyboard.press('Escape')
    assert(await focused('[data-inspect]'))
    assert.equal(await get('[data-log][aria-pressed=true]').getAttribute('data-log'),'a')
  }
  await act('Check attempt #88-b-2')
  await verify('Queued',2)
  assert(await focused('[data-replay]'))
  if (width===390&&!gallery) for (const w of [931,930,461,460,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Replay delivery')
  await verify('Delivered',2)
  await act('Replay receipt')
  assert.match(await get('.re-envelope').innerText(),/Duplicate receipt ignored/)
  await act('All events')
  assert.equal(await history.count(),7)
  if (ux) {
    await act('Trace #88-b-2')
    assert.deepEqual(await history.locator('b').allTextContents(),['Acknowledgment lost · #88-b-2','Attempt 2 queued · Verified','Delivery confirmed · Attempt 2'])
    await act('Back to recipients')
  }
  await act('Reset example')
  assert(await focused('[data-retry]'))
  await page.keyboard.press('Enter')
  await verify('Queued',2)
  await act('Replay delivery')
  await verify('Delivered',2)
  assert.equal(await history.count(),6)
})

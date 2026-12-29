import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'stripe',selector:'.st-event',controls:'button,.st-row,.st-log,.st-stats,.st-controls,.st-pair,#st-scope,.st-log p',
  guide:'Event payload',back:'Back to event',entries:['Type','Routing','Retries'],
},async ({page,get,act,focused,fits,ux,gallery,width})=>{
  const orders = get('[data-domain=orders] .st-row')
  const billing = get('[data-domain=billing] .st-row')
  const original = await orders.innerText()
  const verify = async (n,status,httpNumber,response)=>{
    assert.match(await get('.st-sky p').innerText(),/evt_demo_412/)
    assert.equal(await orders.innerText(),original)
    assert.equal(await billing.locator('[data-state]').innerText(),status)
    assert.equal(await billing.locator('span').nth(1).innerText(),'Attempt '+n)
    assert.equal(await billing.locator('span').nth(2).innerText(),'Last HTTP · Attempt '+httpNumber)
    assert.equal(await billing.locator('strong').last().innerText(),response+' UTC')
    assert.equal(await get('[data-queue]').count(),status==='Failed'?1:0)
    assert.equal(await get('[data-reconcile]').count(),status==='Unconfirmed'?1:0)
    assert.equal(await get('[data-result]').count(),status==='Queued'?3:0)
    if (ux&&await get('#st-scope').isVisible()) {
      assert.match(await get('#st-scope').innerText(),/Excluded · \/orders/)
      assert.match(await get('#st-scope').innerText(),/evt_demo_412/)
    }
    await fits()
  }
  await verify(1,'Failed',1,'503 · 09:41:02')
  await act('Show /orders log')
  assert.equal(await get('#st-log-0 p').count(),1)
  assert.match(await get('#st-log-0').innerText(),/200 · 09:41:01 UTC/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-history="0"]'))
  await act('Show /billing log')
  await act('Hide /billing log')
  if (ux) await act('Review retry scope')
  await act('Retry /billing')
  assert(await focused('.decision-note'))
  await verify(2,'Queued',1,'503 · 09:41:02')
  if (!ux) await act('Show /billing log')
  assert(await get('#st-log-1').isVisible())
  assert.equal(await get('#st-log-1 p').count(),2)
  assert.match(await get('#st-log-1').innerText(),/No reply · 09:41:05 UTC/)
  await act('Replay previous response')
  assert.match(await get('.st-simulation').innerText(),/Ignored reply to attempt 1/)
  await verify(2,'Queued',1,'503 · 09:41:02')
  await act('Receive 503')
  await verify(2,'Failed',2,'503 · 09:41:06')
  assert(await focused('[data-queue]'))
  await get('[data-queue]').press('Enter')
  await act('Simulate timeout')
  await verify(3,'Unconfirmed',2,'503 · 09:41:06')
  assert(await focused('[data-reconcile]'))
  await act('Event payload')
  await page.keyboard.press('Escape')
  await verify(3,'Unconfirmed',2,'503 · 09:41:06')
  if (ux&&!gallery&&width===1280) {
    for (const size of [1025,1024,681,680,320,1280]) {
      await page.setViewportSize({width:size,height:785})
      await fits()
    }
  }
  await act('Check delivery log')
  await verify(3,'Delivered',3,'200 · 09:41:09')
  assert.equal(await get('#st-log-1 p').count(),3)
  assert.match(await get('#st-log-1').innerText(),/Reconciled/)
  if (ux) {
    await act('Close scope')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert(!await get('#st-scope').isVisible())
  }
  await act('Replay failure')
  await verify(1,'Failed',1,'503 · 09:41:02')
  await act('Retry /billing')
  await act('Receive 200')
  await verify(2,'Delivered',2,'200 · 09:41:06')
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'ramp',selector:'.rp-queue',controls:'button,.rp-row,.rp-state,.rp-tools,.rp-empty,.rp-audit,.rp-actions,.rp-file,dialog',
  guide:'Trip report',back:'Back to expenses',entries:['Travel','Documents','Review'],
},async ({page,get,act,hit,focused,fits,ux,gallery,width})=>{
  const rail = get('[data-expense="EX-314"]')
  const stay = get('[data-expense="EX-729"]')
  const original = await rail.innerText()
  const verify = async (stage,count)=>{
    assert.equal(await rail.innerText(),original)
    assert.equal(await stay.locator('.rp-state strong').innerText(),stage)
    assert.equal(await stay.locator('[data-receipt]').innerText(),'stay.pdf')
    assert.equal(await stay.locator('.rp-file span').innerText(),count+' upload attempt'+(count===1?'':'s'))
    assert.equal(await get('[data-retry]').count(),stage==='Failed'?1:0)
    assert.equal(await get('.rp-total strong').innerText(),'$102.00')
    await fits()
  }
  await verify('Failed',1)
  await act('rail.pdf')
  assert(await focused('[data-close]'))
  assert.match(await get('dialog').innerText(),/North Rail · EX-314/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-receipt="EX-314"]'))
  await hit(get('[data-slow]'))
  await act('Retry hotel')
  await verify('Paused',2)
  assert(await get('[data-slow]').isDisabled())
  assert.equal(await get('progress').getAttribute('value'),'60')
  await act('Refresh list')
  assert.equal(await get('.rp-row').first().getAttribute('data-expense'),'EX-729')
  await act('Trip report')
  await page.keyboard.press('Escape')
  await verify('Paused',2)
  await act('Cancel retry')
  await verify('Failed',2)
  assert(await focused('[data-retry]'))
  await act('Retry hotel')
  await act('Resume upload')
  await verify('Attached',3)
  await act('Replay upload')
  await verify('Failed',1)
  if (ux) {
    await act('Failed receipts only')
    assert.equal(await rail.count(),0)
    assert.match(await get('.decision-note').innerText(),/1 file needs attention/)
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    await verify('Failed',1)
  }
  await get('[data-slow]').press('Space')
  await get('[data-retry]').press('Enter')
  await verify('Paused',2)
  if (!gallery&&width===1280&&ux) {
    for (const size of [981,980,641,640,320,1280]) {
      await page.setViewportSize({width:size,height:785})
      await verify('Paused',2)
    }
  }
  await act('Simulate lost reply')
  await verify('Unconfirmed',2)
  assert(await focused('[data-check]'))
  assert.match(await get('.decision-note').innerText(),/Hotel status unknown/)
  await act('Refresh list')
  await verify('Unconfirmed',2)
  if (ux) await act('Failed receipts only')
  await act('stay.pdf')
  assert.match(await get('dialog').innerText(),/Harbor House · EX-729/)
  await act('Close receipt')
  assert(await focused('[data-receipt="EX-729"]'))
  await act('Check attachment')
  if (ux) {
    assert.equal(await get('.rp-row').count(),0)
    assert.match(await get('.rp-empty').innerText(),/No failures left/)
    assert(await focused('[data-alternate]'))
    await fits()
    await act('Show all expenses')
    assert.match(await get('.rp-audit').innerText(),/Verified without another upload/)
  }
  await verify('Attached',2)
  await act('Replay upload')
  await act('Retry hotel')
  await verify('Attached',2)
  if (ux) assert(await focused('.rp-audit'))
})

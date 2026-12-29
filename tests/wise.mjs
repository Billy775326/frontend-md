import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'wise',selector:'.ws-quote',controls:'button,.ws-panel,.ws-actions,.ws-terms,.ws-value,.ws-in,.ws-summary,.decision-note,dialog',
  guide:'Quote details',back:'Back to quote',entries:['Route','Fee','Validity'],
},async ({page,get,act,hit,focused,fits,ux,gallery,width})=>{
  const input = get('#ws-input')
  const verify = async (amount,fee,received,expired)=>{
    assert.equal(await input.inputValue(),amount)
    assert.equal(await get('.ws-value strong').innerText(),received)
    assert.deepEqual(await get('.ws-terms strong').allTextContents(),[fee,'£1 = €1.20',expired?'Expired':'Ready for review'])
    assert.equal(await get('[data-review]:enabled').count(),expired?0:1)
    assert(await input.evaluate(el=>{
      const prefix = el.previousElementSibling.getBoundingClientRect()
      const number = el.getBoundingClientRect()
      return prefix.right<=number.left&&Math.abs(number.top-prefix.top)<4&&el.scrollWidth<=el.clientWidth+1
    }))
    await fits()
  }
  await verify('100.00','£3','€116.40',true)
  if (ux) {
    await act('Show conversion math')
    assert.equal(await get('#ws-formula strong').innerText(),'£97 × 1.20 = €116.40')
  }
  await hit(get('[type=checkbox]'))
  await act('Refresh expired quote')
  await verify('100.00','£3','€116.40',true)
  assert.match(await get('[role=alert]').innerText(),/Refresh failed/)
  assert(await focused('[data-refresh]'))
  await act('Refresh expired quote')
  await verify('100.00','£4','€115.20',false)
  if (ux) {
    assert.equal(await get('#ws-formula strong').innerText(),'£96 × 1.20 = €115.20')
    assert.match(await get('.decision-note').innerText(),/−€1.20/)
  }
  await act('View expired quote')
  await verify('100.00','£3','€116.40',true)
  assert(await focused('[data-current]'))
  assert.equal(await get('[data-refresh]').count(),0)
  await act('Return to latest quote')
  await act('Review updated terms')
  assert(await focused('[data-cancel]'))
  assert.match(await get('dialog').innerText(),/£100.00 GBP → €115.20 EUR/)
  await fits()
  await page.keyboard.press('Escape')
  assert(await focused('[data-review]'))
  await act('Review updated terms')
  await act('Simulate expiry')
  await verify('100.00','£4','€115.20',true)
  assert(!await get('dialog').isVisible())
  await act('Refresh expired quote')
  await verify('100.00','£3','€116.40',false)
  if (ux) assert.match(await get('.decision-note').innerText(),/\+€1.20/)
  await act('Review updated terms')
  await act('Mark reviewed')
  assert.match(await get('.ws-result').innerText(),/Terms reviewed · No money sent/)
  await act('Review again')
  await act('Cancel')
  assert(await focused('[data-review]'))
  for (const invalid of ['','4.99','10.001','12,50','10000','-10']) {
    await input.fill(invalid)
    assert.equal(await input.getAttribute('aria-invalid'),'true')
    assert.equal(await get('.ws-value,[data-review],[data-refresh]').count(),0)
    assert.doesNotMatch(await get('.ws-result').innerText(),/Terms reviewed/)
  }
  await input.fill('5.00')
  await verify('5.00','£3','€2.40',true)
  await input.fill('9999.99')
  await verify('9999.99','£3','€11996.39',true)
  if (!gallery&&ux&&width===1280) {
    for (const size of [961,960,761,760,320,1280]) {
      await page.setViewportSize({width:size,height:785})
      await verify('9999.99','£3','€11996.39',true)
    }
  }
  await input.fill('32.17')
  await act('Quote details')
  await page.keyboard.press('Escape')
  await verify('32.17','£3','€35.00',true)
  await get('[data-refresh]').press('Enter')
  await verify('32.17','£4','€33.80',false)
  if (ux) {
    await act('Hide conversion')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(!await get('#ws-formula').isVisible())
    assert(await focused('[data-alternate]'))
  }
})

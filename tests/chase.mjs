import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'chase',selector:'.cs-accounts',controls:'button,.cs-review,.cs-row,.cs-actions,.cs-option,.cs-inner,.cs-terms,.cs-ack',
  guide:'Account terms',back:'Back to comparison',entries:['Currency','Standard','Plus'],
},async ({page,get,act,hit,focused,fits,ux,gallery})=>{
  const input = get('[inputmode]')
  const ack = get('[type=checkbox]')
  const result = get('.cs-result strong').last()
  const review = async (name,terms)=>{
    await act('Review '+name)
    assert.equal(await get('[data-summary]').innerText(),name+' · '+terms)
    assert(await focused('[type=checkbox]'))
    assert(!await ack.isChecked())
    assert(await get('[data-finish]').isDisabled())
    await hit(ack)
    assert(await get('[data-finish]').isEnabled())
    await fits()
  }
  if (ux) {
    await act('Review account minimum')
    for (const text of ['','1e3','-20','1000000','500.001','five']) {
      await input.fill(text)
      await input.press('Enter')
      assert.equal(await input.getAttribute('aria-invalid'),'true')
      assert.equal(await input.inputValue(),text)
      assert.equal(await result.innerText(),'')
    }
    for (const [text,expected] of [['499.99','$0.01 below minimum'],['500.01','$0.01 above minimum'],['500','Exactly at minimum']]) {
      await input.fill(text)
      await act('Compare amount')
      assert.equal(await result.innerText(),expected)
      assert(await focused('[inputmode]'))
    }
    await input.press('Escape')
    assert(await focused('[data-alternate]'))
    assert(!await input.isVisible())
    await act('Review account minimum')
    assert.equal(await result.innerText(),'Exactly at minimum')
  }
  await review('Everyday','No minimum')
  await act('Everyday Plus')
  assert.equal(await ack.count(),0)
  assert(await focused('[data-option="1"]'))
  await review('Everyday Plus','$500 minimum')
  await act('Sample terms')
  await act('Revised $750')
  assert.equal(await ack.count(),0)
  assert.match(await get('.cs-review [role=alert]').innerText(),/changed from \$500 minimum to \$750 minimum/)
  if (ux) assert.equal(await result.innerText(),'$250.00 below minimum')
  await review('Everyday Plus','$750 minimum')
  await act('Unavailable')
  assert.equal(await get('[data-finish]').count(),0)
  assert(await get('[data-enter]').isDisabled())
  assert.equal(await get('.cs-review [role=alert]').count(),1)
  if (ux) assert.equal(await result.innerText(),'Comparison unavailable')
  await fits()
  await act('Everyday')
  await review('Everyday','No minimum')
  await act('Original $500')
  assert(await ack.isChecked())
  await get('[data-scenario="0"]').press('Escape')
  assert(await focused('[data-settings]'))
  assert(!await get('#cs-terms').isVisible())
  await ack.press('Space')
  assert(await get('[data-finish]').isDisabled())
  await ack.press('Escape')
  assert(await focused('[data-enter]'))
  await act('Everyday Plus')
  await review('Everyday Plus','$500 minimum')
  await act('Back to comparison')
  await review('Everyday Plus','$500 minimum')
  if (gallery) {
    await act('Account terms')
    await page.keyboard.press('Escape')
    assert(await ack.isChecked())
    assert.equal(await get('[data-summary]').innerText(),'Everyday Plus · $500 minimum')
  }
  await act('Finish example')
  assert.match(await get('[data-done]').innerText(),/Everyday Plus · \$500 minimum. No application was sent/)
  assert(await focused('[data-done]'))
  await act('Return to comparison')
  assert(await focused('[data-enter]'))
  if (ux) await act('Close requirements')
})

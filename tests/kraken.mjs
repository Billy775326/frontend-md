import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'kraken',selector:'.kr-alert',controls:'button,.kr-preview,.kr-panel,.kr-line,.kr-buttons,.kr-samples,.kr-result,#kr-test',
  guide:'Alert details',back:'Back to alert',entries:['Threshold','Condition','Delivery'],
},async ({page,get,act,hit,focused,fits,ux,gallery})=>{
  const input = get('[inputmode]')
  const sample = i=>get('[name=quote]').nth(i)
  async function tryPrices(below) {
    const values = ['$99.99','$100.01','$100']
    for (let i=0;i<3;i++) {
      await hit(sample(i))
      assert(await sample(i).isChecked())
      const hitRule = below?i===0:i===1
      assert.equal(await get('.kr-result').innerText(),i===2?'Equal · no alert':values[i]+' · '+(hitRule?'Would trigger':'No alert'))
    }
    if (ux) {
      assert.equal(await get('.kr-boundary strong').innerText(),values[below?0:1])
      assert.deepEqual(await get('#kr-test b').allTextContents(),[
        '$99.99 · '+(below?'Alert':'No alert'),'$100 · No alert','$100.01 · '+(below?'No alert':'Alert'),
      ])
    }
    await fits()
  }
  if (ux) await act('Test threshold')
  await tryPrices(false)
  await act('Review rule')
  assert(await focused('[data-save]'))
  await act('Below')
  assert.equal(await get('[data-save]').count(),0)
  await tryPrices(true)
  await act('Review rule')
  await act('Cancel')
  assert(await focused('[data-review]'))
  await act('Review rule')
  await page.keyboard.press('Escape')
  assert.equal(await get('[data-save]').count(),0)
  assert.equal(await get('[data-saved]').count(),0)
  await input.press('Enter')
  const original = await get('.decision-note').innerText()
  await act('Save locally')
  assert(await focused('[data-saved]'))
  assert.equal(await get('[data-saved] p').innerText(),original)
  assert(await get('[data-review]').isDisabled())
  await act('EUR')
  assert.equal(await input.inputValue(),'')
  for (const value of ['0','-5','1.234','1e5','1000000','']) {
    await input.fill(value)
    assert.equal(await input.getAttribute('aria-invalid'),'true')
    assert(await get('[data-review]').isDisabled())
    assert.equal(await get('[name=quote]').count(),0)
    assert.equal(await get('[data-saved] p').innerText(),original)
  }
  await input.fill('999999.99')
  await fits()
  await input.fill('83.15')
  await act('Review rule')
  assert.equal(await get('.kr-review h3').innerText(),'Replace saved rule?')
  await input.fill('83.16')
  assert.equal(await get('[data-save]').count(),0)
  await act('Review rule')
  await act('USD')
  assert.equal(await get('[data-save]').count(),0)
  assert.equal(await input.inputValue(),'100')
  await act('EUR')
  assert.equal(await input.inputValue(),'83.16')
  if (gallery) {
    await act('Alert details')
    await page.keyboard.press('Escape')
    assert.equal(await input.inputValue(),'83.16')
  }
  await act('Review rule')
  await act('Save locally')
  const saved = 'Notify me when AUR falls below €83.16 EUR.'
  assert.equal(await get('[data-saved] p').innerText(),saved)
  await act('Remove saved rule')
  assert(await focused('[data-undo]'))
  await act('Undo removal')
  assert.equal(await get('[data-saved] p').innerText(),saved)
  if (ux) {
    await act('Close test')
    await act('Test threshold')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await get('#kr-test').count(),0)
  }
  await act('Above')
  assert.equal(await get('[data-saved] p').innerText(),saved)
  assert(await get('[data-review]').isEnabled())
})

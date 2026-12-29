import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'mercury',selector:'.my-invoice',controls:'button,.my-head,.my-fields,.my-line,.my-paper,.my-edit,.my-source,#my-proof,.decision-note',
  guide:'Invoice notes',back:'Back to invoice',entries:['Vendor','Currency','Matching'],
},async ({page,get,act,hit,focused,fits,ux,gallery,width})=>{
  const original = await get('#my-document').innerHTML()
  const input = get('#my-glyph')
  const verify = async reference=>{
    assert.equal(await get('#my-document').innerHTML(),original)
    assert.deepEqual(await get(ux?'[data-source] strong':'.my-line strong').allTextContents(),['North Studio','$640.00',reference])
    assert.equal(await get('.decision-note strong').innerText(),reference==='B102'?'Reference matched':'Check first character')
    await fits()
  }
  await verify('8102')
  await input.fill('8')
  await act('Correct reference')
  assert(await focused('#my-glyph'))
  assert.match(await get('#my-error').innerText(),/uppercase letter/)
  assert.equal(await input.getAttribute('aria-invalid'),'true')
  await verify('8102')
  await input.fill('BX')
  await input.press('Enter')
  assert.equal(await input.inputValue(),'BX')
  assert.equal(await input.getAttribute('aria-invalid'),'true')
  await input.fill('Q')
  if (ux) {
    for (const [i,field] of ['vendor','total','reference'].entries()) {
      const button = '[data-source="'+i+'"]'
      await act('Show '+field+' source')
      assert(await focused(button))
      assert.equal(await get('.my-source:visible').count(),1)
      assert.equal(await get('.my-source:visible span').innerText(),'Scan 19 · '+['North Studio','$640.00','B102'][i])
      assert.equal(await get('.my-source:visible use').getAttribute('href'),'#my-document')
      assert.equal(await get('.my-sheet>rect').getAttribute('x'),['70','305','286'][i])
      await fits()
      await page.keyboard.press('Escape')
      assert(await focused(button))
      assert.equal(await get('.my-source:visible').count(),0)
    }
    await act('Show total source')
    await act('Magnify first character')
    assert(!await get('#my-source-1').isVisible())
    assert.equal(await get('#my-proof use').getAttribute('clip-path'),'url(#my-clip-295)')
    assert.equal(await get('#my-proof clipPath rect').getAttribute('width'),'16')
    assert.equal(await get('#my-proof text').textContent(),'8')
    await act('Fit reference')
    await get('[data-alternate]').press('Enter')
    assert(await focused('[data-alternate]'))
  }
  await act('Invoice notes')
  await page.keyboard.press('Escape')
  assert.equal(await input.inputValue(),'Q')
  await input.fill('B')
  assert.equal(await input.getAttribute('aria-invalid'),'false')
  await hit(get('[type=checkbox]'))
  await act('Correct reference')
  await verify('8102')
  assert.match(await get('#my-error').innerText(),/8102 is unchanged/)
  assert.equal(await input.inputValue(),'B')
  assert(!await get('[type=checkbox]').isChecked())
  assert(await focused('.my-primary'))
  await act('Retry correction')
  assert(await focused('[data-undo]'))
  await verify('B102')
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/8102 → B102/)
    assert.equal(await get('#my-proof text').textContent(),'B')
    if (!gallery&&width===1280) {
      for (const size of [941,940,781,780,421,420]) {
        await page.setViewportSize({width:size,height:785})
        await fits()
      }
      await page.setViewportSize({width,height:785})
    }
  }
  await act('Undo correction')
  assert(await focused('#my-glyph'))
  await verify('8102')
  if (ux) {
    assert.equal(await get('#my-proof text').textContent(),'8')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert(!await get('#my-proof').isVisible())
  }
  await input.press('Enter')
  await verify('B102')
})

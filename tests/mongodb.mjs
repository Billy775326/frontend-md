import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'mongodb',selector:'.mg-explorer',controls:'button,.mg-heading,.mg-fields,.mg-selection,pre,.mg-value',
  guide:'Collection',back:'Back to document',entries:['Key','Items','Location'],
},async ({page,get,act,hit,focused,fits,ux,gallery,width})=>{
  await page.context().grantPermissions(['clipboard-read','clipboard-write'])
  const copy = get('[data-copy]')
  const index = i=>'[data-index="'+i+'"]'
  async function selected(path,value) {
    assert.equal(await get('pre').textContent(),path)
    if (value===undefined) {
      assert(await copy.isDisabled())
      assert.equal(await get('.mg-value').count(),0)
    } else {
      assert.equal(await get('.mg-value strong').textContent(),JSON.stringify(value))
      assert.equal(await get('.mg-value span').textContent(),typeof value==='number'?'Number':'String')
      await act('Copy path')
      await page.waitForFunction(()=>document.querySelector('[data-feedback]').textContent.startsWith('Copied'))
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),path)
    }
    await fits()
  }
  await selected('items[1]')
  await act('Expand item 1')
  await selected('items[1].city','Oslo')
  if (ux) {
    await act('Use JSON Pointer')
    assert(await focused('[data-alternate]'))
    await selected('/items/1/city','Oslo')
    await act('Use dot path')
  }
  await hit(get('[data-key=quantity]'))
  await selected('items[1].quantity',2)
  await hit(get('[data-key="zone/id~local"]'))
  await selected('items[1]["zone/id~local"]','NO-2')
  if (ux) {
    await act('Use JSON Pointer')
    await selected('/items/1/zone~1id~0local','NO-2')
    if (width===390&&!gallery) for (const w of [851,850,521,520,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  await act('Collection')
  await page.keyboard.press('Escape')
  assert.match(await get('pre').textContent(),ux?/~1id~0local/:/zone\/id~local/)
  await act('Collapse')
  await selected(ux?'/items/1':'items[1]')
  await get(index(1)).press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  assert(await focused('[data-key=city]'))
  await page.keyboard.press('ArrowLeft')
  assert(await focused(index(1)))
  await act('Expand item 0')
  await selected(ux?'/items/0/city':'items[0].city','Bergen')
  await act('Load latest sample')
  assert.equal(await get(index(1)).count(),0)
  await selected(ux?'/items/0/city':'items[0].city','Bergen')
  await act('Restore original sample')
  await act('Expand item 1')
  await selected(ux?'/items/1/city':'items[1].city','Oslo')
  await act('Load latest sample')
  await selected(ux?'/items':'items')
  assert.match(await get('.mg-version').innerText(),/disappeared/)
  await act('Restore original sample')
  await selected(ux?'/items':'items')
  await act('Expand item 1')
  await act('order_191')
  await selected(ux?'/items':'items')
  assert.equal(await get('[data-feedback]').textContent(),'')
  await act('Expand item 1')
  const path = ux?'/items/1/city':'items[1].city'
  await selected(path,'Paris')
  await page.evaluate(()=>navigator.clipboard.writeText=()=>Promise.reject(new Error('Denied')))
  await act('Copy path')
  assert.equal(await page.evaluate(()=>getSelection().toString()),path)
  assert.match(await get('[data-feedback]').innerText(),/Copy blocked/)
  await page.evaluate(()=>navigator.clipboard.writeText=()=>new Promise(resolve=>window.finishCopy=resolve))
  await act('Copy path')
  await act('Load latest sample')
  await page.evaluate(()=>window.finishCopy())
  await selected(ux?'/items':'items')
  assert.equal(await get('[data-feedback]').textContent(),'')
  await page.evaluate(()=>{delete navigator.clipboard.writeText})
  await act('order_190')
  await act('Expand item 1')
  await selected(path,'Oslo')
})

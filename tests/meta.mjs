import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'meta',selector:'.mt-store',guide:'Product guide',back:'Back to dock',
  entries:['Dock','Connector','Package'],controls:'button,dialog,table,th,td,.mt-rail,.mt-pair,.mt-choice',
},async ({root,get,page,act,hit,focused,fits,ux,width,gallery})=>{
  const text = ()=>root.innerText()
  const has = async value=>assert((await text()).includes(value),value)
  const esc = ()=>page.keyboard.press('Escape')
  const choose = async code=>hit(get('input[value="'+code+'"]'))
  const confirm = async code=>{
    await act('Check model')
    await choose(code)
    await act('Use model')
    assert(await focused('[data-model]'))
  }
  const selected = async gen=>{
    assert.equal(await get('[data-gen="'+gen+'"]').getAttribute('aria-pressed'),'true')
    if (ux) assert.equal(await get('tbody tr').nth(gen).getAttribute('aria-current'),'true')
  }
  assert(await get('[data-enlarge]').evaluate(async (element,file)=>{
    const img = new Image()
    img.src = getComputedStyle(element).backgroundImage.slice(5,-2)
    await img.decode()
    return img.naturalWidth>800 && (!file||img.src.startsWith('data:image/webp'))
  },!gallery))
  await act('Enlarge dock photo')
  await fits()
  await act('Close photo')
  assert(await focused('[data-enlarge]'))
  await get('[data-enlarge]').press('Enter')
  await esc()
  await has('Direct connection')
  if (ux) {
    await act('Compare connectors')
    await has('Studio II · Adapter')
    await fits()
    await selected(0)
  }
  await act('Generation 2')
  await selected(1)
  await has('Adapter required')
  await has('D10 uses A. Studio II needs B.')
  await has('A–B adapter · Out of stock')
  if (ux&&width===1280) {
    for (const w of [961,960,761,760,480,1280]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  await act('View compatible dock')
  await has('D20 charging dock')
  await has('Your dock is still D10.')
  await fits()
  await act('Back to my dock')
  assert(await focused('[data-other]'))
  await act('View compatible dock')
  await esc()
  await selected(1)
  await act('Check model')
  await choose('D20')
  await act('Cancel')
  await has('Model D10')
  await act('Check model')
  assert(await get('input[value="D10"]').isChecked())
  await choose('Unknown')
  await fits()
  await esc()
  assert(await focused('[data-model]'))
  await has('Model D10')
  await confirm('Unknown')
  await selected(1)
  await has('Identify your dock')
  assert.doesNotMatch(await text(),/Adapter required|Direct connection|Out of stock|In stock|D20/)
  assert.equal(await get('[data-other]').count(),0)
  await fits()
  await confirm('D20')
  await selected(1)
  await has('D20 and Studio II both use contact B.')
  await act('Generation 1')
  await selected(0)
  await has('B–A adapter · In stock')
  assert.equal(await get('[data-other]').count(),0)
  await confirm('D10')
  await has('Direct connection')
  if (ux) {
    await act('Close matrix')
    await act('Generation 2')
    await has('D10 · Your dock')
    await has('D20 · Alternative')
    await fits()
    await act('Compare connectors')
    assert.equal(await get('.mt-choice').count(),0)
    await esc()
    assert(await focused('[data-alternate]'))
    await act('Generation 1')
    assert.equal(await get('.mt-choice').count(),0)
  }
})

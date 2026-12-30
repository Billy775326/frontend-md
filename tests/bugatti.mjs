import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'bugatti',selector:'.atelier',guide:'Design notes',back:'Back to exterior',
  entries:['Body','Wheel','View'],controls:'button,.brandbar,.decision-note,.atelier-caption,#atelier-index',
},async ({page,get,act,focused,fits,ux,touch})=>{
  const image = get('.atelier-stage img')
  const crop = async ()=>{
    await image.evaluate(img=>img.decode())
    const [left,right,width] = await image.evaluate(img=>{
      const stage = img.closest('.atelier-stage').getBoundingClientRect()
      const rect = img.getBoundingClientRect()
      return [stage.left-rect.left,rect.right-stage.right,rect.width]
    })
    assert(left>=-1 && right>=-1)
    return width
  }
  const full = await crop()
  await act('Inspect wheel')
  assert(await focused('[data-return]'))
  const wheel = await crop()
  assert(wheel>full)
  await act('Zoom in')
  assert(Math.abs(await crop()-wheel*2)<1)
  await image.evaluate(img=>img.src='data:image/webp;base64,AA==')
  await get('[data-retry]').waitFor()
  assert(await get('[data-zoom]').isDisabled())
  await fits()
  await act('Retry image')
  await get('[data-retry]').waitFor({state:'hidden'})
  assert(Math.abs(await crop()-wheel*2)<1)
  await act('Zoom out')
  await act('Return to side profile')
  assert(await focused('[data-inspect="0"]'))
  await act('Inspect arc')
  await crop()
  await act('Zoom in')
  await fits()
  await page.keyboard.press('Escape')
  assert(await focused('[data-inspect="1"]'))
  if (!ux) return
  await act('Show inspection key')
  await fits()
  for (const [number,name] of [['0','Front alloy'],['1','C-line']]) {
    await act('Locate '+name)
    assert.equal(await get('.atelier-map span').innerText(),'0'+(Number(number)+1))
    assert.equal(await get('[data-zoom]').getAttribute('aria-pressed'),String(number==='1'))
    await fits()
    if (touch) await act('Return to side profile')
    else await page.keyboard.press('Escape')
    assert(await focused('[data-pin="'+number+'"]'))
  }
  await act('02 · C-line')
  await act('01 · Front alloy')
  await act('Return to side profile')
  assert(await focused('[data-key="0"]'))
  await act('Hide key')
  await get('[data-alternate]').press('Enter')
  await act('02 · C-line')
  await act('Hide key')
  await act('Return to side profile')
  assert(await focused('[data-inspect="1"]'))
  await act('Show inspection key')
  await page.keyboard.press('Escape')
  assert.equal(await get('[data-alternate]').getAttribute('aria-expanded'),'false')
  assert(await focused('[data-alternate]'))
})

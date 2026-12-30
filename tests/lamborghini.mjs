import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'lamborghini',selector:'.paint-studio',guide:'Finish guide',back:'Back to studio',
  entries:['Solar gold','Glacier blue','Studio'],controls:'button,.paint-readout,figure,.paint-controls,.paint-title',
},async ({page,get,act,fits,focused,ux,touch})=>{
  const views = async (count,scale)=>{
    const frames = await get('figure img').evaluateAll(images=>Promise.all(images.map(async image=>{
      await image.decode()
      const frame = image.parentNode.getBoundingClientRect()
      return [image.src,frame.width,frame.height,Math.round(image.getBoundingClientRect().width/frame.width)]
    })))
    assert.equal(frames.length,count)
    assert.equal(frames[0][3],scale)
    if (count===2) assert.deepEqual(frames[0],frames[1])
  }
  await views(1,1)
  await act('Zoom to door')
  await act('Glacier blue')
  await views(1,2)
  assert.match(await get('figure img').evaluate(img=>getComputedStyle(img).filter),/glacier/)
  if (ux) {
    await act('Compare paints')
    await views(2,2)
    await fits()
    await act('Solar gold')
    const blue = get('[data-finish="1"] img')
    await blue.evaluate(img=>img.src='data:image/webp;base64,AA==')
    await get('[data-retry="1"]').waitFor()
    assert(await get('[data-finish="0"] img').isVisible())
    assert.equal(await get('[data-paint="0"]').getAttribute('aria-pressed'),'true')
    await fits()
    await act('Retry Glacier blue')
    await get('[data-retry="1"]').waitFor({state:'hidden'})
    await views(2,2)
    await get('[data-paint="1"]').press('Enter')
    if (touch) await act('Single car')
    else await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.match(await get('figcaption').innerText(),/Glacier blue · Selected/)
    await views(1,2)
  }
  await act('Solar gold')
  await act('Full profile')
  await views(1,1)
  assert.match(await get('[role=status]').innerText(),/Gold selected/)
  if (ux) {
    await act('Compare paints')
    await views(2,1)
    await act('Single car')
  }
})

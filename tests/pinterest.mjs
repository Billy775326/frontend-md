import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'pinterest',selector:'.coast-pins',guide:'Board notes',back:'Back to pins',
  entries:['Travel','Typography','Palette'],
  controls:'h2,h3,button,dialog,.coast-caption,.coast-feedback,.coast-toolbar,.decision-note',
},async ({page,get,act,hit,focused,fits,ux,width})=>{
  const chooser = get('[data-choose]')
  const choose = async i=>{
    await hit(get('[data-board="'+i+'"]'))
    await get('dialog').waitFor({state:'hidden'})
  }
  const saved = async (i,yes)=>assert.equal(await get('[data-save="'+i+'"]').getAttribute('aria-pressed'),String(yes))
  const count = async n=>assert.equal(await get('[data-locate]').count(),n)
  const grid = await get('.coast-grid').elementHandle()
  for (const [i,pin] of ['Harbor','Breakfast','Poster','Old town','Lighthouse','Sunset'].entries()) {
    await act('Open '+pin)
    assert.equal(await get('dialog h3').innerText(),pin)
    if (i===3) await page.setViewportSize({width:width===1280?390:1280,height:785})
    await fits()
    if (i%2) await page.keyboard.press('Escape')
    else await act('Close image')
    await get('dialog').waitFor({state:'hidden'})
    assert(await focused('[data-open="'+i+'"]'))
    if (i===3) {
      await page.setViewportSize({width,height:785})
      assert(await focused('[data-open="3"]'))
    }
  }
  await hit(chooser)
  await act('Cancel')
  assert(await focused('[data-choose]'))
  await act('Save to Travel')
  if (ux) {
    await act('Preview Travel board')
    await count(1)
    await act('Harbor')
    assert(await focused('[data-open="0"]'))
  }
  await hit(chooser)
  assert.deepEqual(await get('[data-board] span').allTextContents(),['1','0','0'])
  await choose(1)
  await saved(0,false)
  await act('Save to Typography')
  await saved(0,true)
  await act('Save Poster to Typography')
  await fits()
  if (ux) await count(2)
  await act('Undo save')
  await saved(0,false)
  await hit(chooser)
  assert.deepEqual(await get('[data-board] span').allTextContents(),['1','1','0'])
  if (ux) await hit(get('dialog input'))
  await choose(2)
  await act('Save Sunset to Palette')
  if (ux) {
    await saved(5,false)
    await count(0)
    await fits()
    await act('Retry')
    await saved(5,true)
    await count(1)
    await hit(chooser)
    await hit(get('dialog input'))
    await choose(2)
    await act('Save Lighthouse to Palette')
    await saved(4,false)
    await act('Choose another board')
    await page.keyboard.press('Escape')
    assert(await focused('[data-other]'))
    await act('Choose another board')
    await choose(0)
    await page.waitForFunction(()=>document.activeElement.dataset.save==='4')
    await act('Save Lighthouse to Travel')
    await count(2)
    await act('Undo Lighthouse save')
    await count(1)
    await act('Close board')
  } else {
    await saved(5,true)
    await hit(chooser)
    await choose(0)
  }
  await saved(0,true)
  await act('Undo save')
  await saved(0,false)
  for (const i of [1,3,4]) {
    await hit(get('[data-save="'+i+'"]'))
    await saved(i,true)
    await hit(get('[data-save="'+i+'"]'))
    await saved(i,false)
  }
  assert(await grid.evaluate(node=>node.isConnected))
  assert(await get('[data-open="0"] .coast-image').evaluate(async el=>{
    const photo = new Image()
    photo.src = getComputedStyle(el).backgroundImage.slice(5,-2)
    await photo.decode()
    return photo.naturalWidth===1536
  }))
})

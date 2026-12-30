import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'ysl',selector:'.yl-look',guide:'Garment details',back:'Back to collection',
  controls:'button,dialog,.yl-row,.yl-line,figure,.yl-field,.yl-select,.yl-page',
  entries:['Color','Material','Silhouette'],
},async ({page,root,act,get,hit,focused,fits,gallery,ux,width})=>{
  const has = async value=>assert((await root.innerText()).includes(value),value)
  const escape = ()=>page.keyboard.press('Escape')
  const selected = async (shade,size,index)=>{
    assert.equal(await get('[data-finish="'+shade+'"]').getAttribute('aria-pressed'),'true')
    assert.equal(await get('[data-fit="'+size+'"]').getAttribute('aria-pressed'),'true')
    assert.equal(await get('figure .yl-photo').getAttribute('data-shade'),shade)
    assert.equal(await get('figure .yl-photo').getAttribute('data-detail'),String(index))
  }
  const image = get('figure .yl-photo')
  const top = ()=>page.evaluate(()=>scrollY)
  assert(await image.evaluate(async (node,file)=>{
    const img = new Image()
    img.src = getComputedStyle(node).backgroundImage.slice(5,-2)
    await img.decode()
    return img.naturalWidth===img.naturalHeight && (!file||img.src.startsWith('data:image/webp'))
  },!gallery))
  if (ux) await act('Remember this look')
  await get('[data-inspect]').scrollIntoViewIfNeeded()
  const start = await top()
  await act('Inspect weave')
  await has('Linen detail')
  await act('Back to jacket')
  assert.equal(await top(),start)
  assert(await focused('[data-inspect]'))
  await act('Inspect weave')
  await hit(get('[data-finish="Ivory"]'))
  await act('38')
  await selected('Ivory',38,1)
  if (ux) {
    await has('Look 08 saved · Espresso / 40')
    if (width===1280) for (const w of [951,950,741,740,1280]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  await get('[data-zoom]').scrollIntoViewIfNeeded()
  await get('[data-zoom]').focus()
  const prior = await top()
  await page.keyboard.press('Enter')
  await get('dialog').waitFor()
  for (const part of [2,3,0,1]) {
    await hit(get('[data-part="'+part+'"]'))
    assert.equal(await get('dialog .yl-photo').getAttribute('data-part'),String(part))
    assert.equal(await get('dialog .yl-photo').getAttribute('data-shade'),'Ivory')
    assert(await get('dialog .yl-photo').evaluate(el=>{
      const rect = el.getBoundingClientRect()
      return [...el.closest('dialog').querySelectorAll('button')].every(b=>{
        const button = b.getBoundingClientRect()
        return button.top>=rect.bottom||button.bottom<=rect.top
      })
    }))
  }
  await fits()
  await escape()
  await get('dialog').waitFor({state:'hidden'})
  assert(await focused('[data-zoom]'))
  assert.equal(await top(),prior)
  await selected('Ivory',38,1)
  if (ux) {
    await act('Restore saved look')
    await selected('Espresso',40,1)
    await act('42')
    await act('Save Espresso / 42 instead')
    await has('Look 08 saved · Espresso / 42')
    await act('Forget look')
    assert.equal(await get('[data-restore]').count(),0)
  }
  await escape()
  assert(await focused('[data-inspect]'))
  for (const size of [36,38,40,42,44]) await act(String(size))
  await hit(get('[data-finish="Espresso"]'))
  await selected('Espresso',44,0)
  // Fail only the next enlarged preview. The already painted garment must survive.
  await page.evaluate(()=>{
    const decode = HTMLImageElement.prototype.decode
    HTMLImageElement.prototype.decode = function () {
      HTMLImageElement.prototype.decode = decode
      return Promise.reject(new Error('Sample preview unavailable'))
    }
  })
  await act('Enlarge image')
  await has('IMAGE COULD NOT OPEN')
  assert(await get('dialog').isHidden())
  assert(await image.isVisible())
  await selected('Espresso',44,0)
  await act('Enlarge image')
  await get('dialog').waitFor()
  assert.equal(await get('.yl-message').innerText(),'')
  await hit(get('[data-part="3"]'))
  await act('Close image')
  assert(await focused('[data-zoom]'))
  await selected('Espresso',44,0)
})

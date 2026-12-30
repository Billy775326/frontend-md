import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'dji',selector:'.flight-gallery',guide:'Shoot notes',back:'Back to shots',
  entries:['Summit','Coast','Camera'],
  controls:'button,a,.flight-frames,.flight-caption,.flight-line,.decision-note,dialog',
},async ({page,root,get,hit,act,focused,fits,ux,gallery})=>{
  const tile = id=>get('[data-shot="'+id+'"]')
  const mountain = tile('SUM-018')
  const shore = tile('CST-042')
  const capture = async (frame,value)=>{
    assert.equal(await frame.locator('.flight-settings').innerText(),value)
    const photo = frame.locator('.flight-open .flight-photo')
    const style = await photo.evaluate(async el=>{
      const style = getComputedStyle(el)
      const image = new Image()
      image.src = style.backgroundImage.slice(5,-2)
      await image.decode()
      return [image.naturalWidth,style.backgroundPositionX,el.clientWidth,el.clientHeight,image.src.startsWith('data:image/webp')]
    })
    assert(style[0]>=1500 && (gallery||style[4]))
    assert.equal(style[1],frame===shore?'100%':'0%')
    assert.equal(style[2],style[3])
  }
  const preview = async (name,expected,escape)=>{
    await act('Enlarge '+name)
    const dialog = get('dialog[open]')
    assert(await dialog.isVisible())
    assert((await dialog.innerText()).includes(expected))
    const region = dialog.locator('.flight-inspect')
    assert(await region.evaluate(el=>el.clientWidth===el.scrollWidth))
    await act('Inspect at 2×')
    assert(await region.evaluate(el=>el===document.activeElement&&el.scrollWidth>=el.clientWidth*2-1&&el.scrollLeft>0))
    await region.press('End')
    assert(await region.evaluate(el=>el.scrollTop>0&&el.scrollHeight-el.clientHeight-el.scrollTop<=1))
    await region.press('Home')
    assert(await region.evaluate(el=>el.scrollTop===0))
    const x = await region.evaluate(el=>el.scrollLeft)
    await region.press('ArrowLeft')
    assert(await region.evaluate((el,origin)=>el.scrollLeft<origin,x))
    await region.press('ArrowRight')
    await region.press('ArrowDown')
    assert(await region.evaluate(el=>el.scrollTop>0))
    await region.press('ArrowUp')
    assert(await region.evaluate(el=>el.scrollTop===0))
    if (!escape) {
      await act('Fit frame')
      assert(await region.evaluate(el=>el.clientWidth===el.scrollWidth))
    }
    await fits()
    if (escape) await page.keyboard.press('Escape')
    else await act('Close preview')
    assert.equal(await dialog.count(),0)
    assert(await focused('[aria-label="Enlarge '+name+'"]'))
  }
  const download = async (name,expected,other)=>{
    const [file] = await Promise.all([
      page.waitForEvent('download'),hit(root.getByRole('link',{name:'Download settings'})),
    ])
    assert.equal(file.suggestedFilename(),name+'.txt')
    const result = readFileSync(await file.path(),'utf8')
    assert(result.includes(expected) && !result.includes(other))
  }
  const peak = '70 mm · f/2.8 · ISO 400'
  const sea = '24 mm · f/4 · ISO 100'
  const absent = 'Camera and settings unavailable'
  await capture(mountain,peak)
  await preview('Summit',peak,true)
  await act('Coast')
  await capture(shore,sea)
  await preview('Coast',sea,false)
  await act('View shared copy')
  await capture(shore,absent)
  assert.doesNotMatch(await shore.innerText(),/Studio 3|Air 2|mm|ISO/)
  await preview('Coast',absent,true)
  if (ux) {
    assert(await get('.decision-note button').isDisabled())
    assert.equal(await root.getByRole('link').count(),0)
    await act('Compare shots')
    await fits()
    await capture(mountain,peak)
    await capture(shore,absent)
    await act('Summit')
    await download('SUM-018',peak,sea)
    await hit(shore.locator('[data-copy]'))
    await capture(shore,sea)
    await preview('Coast',sea,false)
    assert.equal(await mountain.getAttribute('data-current'),'true')
    await act('Coast')
    await download('CST-042',sea,peak)
    await act('Single frame')
    assert.equal(await mountain.count(),0)
  } else await act('Restore original')
  await capture(shore,sea)
  await act('Summit')
  await capture(mountain,peak)
})

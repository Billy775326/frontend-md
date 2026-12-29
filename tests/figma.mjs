import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'figma',selector:'.fg-file',controls:'button,.fg-tools,.fg-layout,.fg-list,.decision-note,.fg-footer',
  guide:'Layers',back:'Back to artboard',entries:['Hero','Heading','Comments'],
},async ({page,get,act,hit,focused,fits,ux,width,gallery})=>{
  const pin = id=>get('[data-pin="'+id+'"]')
  const thread = id=>get('[data-thread="'+id+'"]')
  const stage = get('.fg-stage')
  const geometry = async (zoomed,inView=true)=>{
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
    const result = await stage.evaluate(el=>{
      const view = el.getBoundingClientRect()
      const board = el.querySelector('.fg-world').getBoundingClientRect()
      const heading = el.querySelector('.fg-heading')
      const layer = heading.getBoundingClientRect()
      const range = document.createRange()
      range.selectNodeContents(heading)
      const text = range.getBoundingClientRect()
      const pin = el.querySelector('[data-pin="3"]').getBoundingClientRect()
      return {
        scale:board.width/view.width,
        dx:Math.abs(pin.left+pin.width/2-layer.right),
        dy:Math.abs(pin.top+pin.height/2-layer.top-layer.height/2),
        clipped:pin.right>view.right+1||pin.top<view.top-1||pin.bottom>view.bottom+1||text.left<view.left-1||text.right>view.right+1,
        obscured:[...el.querySelectorAll('[data-pin]')].some(node=>{
          const p = node.getBoundingClientRect()
          return p.right>text.left&&p.left<text.right&&p.bottom>text.top&&p.top<text.bottom
        }),
      }
    })
    assert(Math.abs(result.scale-(zoomed?2:1))<.01)
    assert(result.dx<1&&result.dy<1&&!result.obscured,JSON.stringify(result))
    if (inView) assert(!result.clipped,JSON.stringify(result))
    await fits()
  }
  await geometry(false)
  for (const id of [1,2,3]) {
    await hit(pin(id))
    assert.equal(await thread(id).getAttribute('aria-pressed'),'true')
    await act('Resolve pin 0'+id)
    assert.match(await thread(id).innerText(),/✓/)
    await act('Reopen pin 0'+id)
    assert.doesNotMatch(await pin(id).innerText(),/✓/)
  }
  await act('Zoom to pin 3')
  await geometry(true)
  const left = await stage.evaluate(el=>el.scrollLeft)
  await stage.press('ArrowRight')
  assert(await stage.evaluate(el=>el.scrollLeft)>left)
  await stage.press('ArrowDown')
  await geometry(true,false)
  await stage.press('ArrowLeft')
  await stage.press('ArrowUp')
  for (const id of [1,2,3]) {
    await hit(thread(id))
    assert.equal(await pin(id).getAttribute('aria-pressed'),'true')
  }
  await geometry(true)
  await act('Resolve pin 03')
  assert(await focused('[data-change]'))
  await geometry(true)
  if (width===390&&!gallery) for (const w of [881,880,471,470,320,390]) {
    await page.setViewportSize({width:w,height:785})
    await geometry(true)
  }
  await act('Fit artboard')
  await geometry(false)
  assert.match(await pin(3).innerText(),/03 ✓/)
  assert.doesNotMatch(await pin(2).innerText(),/✓/)
  if (ux) {
    await act('Replace heading layer')
    assert.equal(await pin(3).count(),0)
    assert.match(await thread(3).innerText(),/Detached/)
    assert(await get('[data-zoom]').isDisabled())
    await hit(thread(1))
    await hit(thread(3))
    await act('Attach to new heading')
    assert(await focused('[data-thread="3"]'))
    assert.match(await thread(3).innerText(),/03 ✓ · New heading/)
    assert.match(await get('.decision-note').innerText(),/Mina/)
    await geometry(false)
  }
  await act('Reopen pin 03')
  await act('Zoom to pin 3')
  await geometry(true)
  await page.keyboard.press('Escape')
  assert(await focused('[data-zoom]'))
  await act('Reset example')
  await geometry(false)
})

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
async function inspect(width,ux) {
  const touch = width < 768
  const page = await browser.newPage({viewport:{width,height:850},offline:true,hasTouch:touch,locale:'zh-CN'})
  page.setDefaultTimeout(4000)
  page.on('pageerror', e=>errors.push(e.message))
  page.on('request', r=>{ if (/^https?:/.test(r.url())) errors.push(r.url()) })
  const el = sel=>page.locator(sel)
  const click = sel=>touch ? el(sel).tap() : el(sel).click()
  const focused = sel=>el(sel).evaluate(node=>node===document.activeElement)
  const fits = async ()=> assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), 'Overflow at '+width)
  const loaded = async ()=> {
    await el('.mj-frame img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
    await fits()
  }
  const planes = ()=>el('.mj-plane').evaluateAll(nodes=>nodes.map(n=>{
    const {a,e,f} = new DOMMatrix(getComputedStyle(n).transform)
    return [a,e,f]
  }))
  const frame = '[data-frame="0"]'
  const picker = '[data-format-picker]'
  const openMenu = async () => {
    await click(picker)
    const bounds = await el('#mj-options').boundingBox()
    assert(bounds && bounds.x >= 0 && bounds.x + bounds.width <= page.viewportSize().width,
      'Framing menu clipped at ' + page.viewportSize().width)
    await fits()
  }
  const choice = i=>'[data-format-index="'+i+'"]'
  const candidate = i=>'[data-candidate="'+i+'"]'
  const pick = '[data-pick]'
  async function drag(sel,yRatio) {
    const target = el(sel)
    await target.evaluate(node=>node.scrollIntoView({block:'center'}))
    const box = await target.boundingBox()
    const x = box.x+box.width*.5, y = box.y+box.height*yRatio
    if (touch) {
      const client = await page.context().newCDPSession(page)
      for (const [type,dx] of [['touchStart',0],['touchMove',20],['touchMove',52],['touchEnd',0]]) {
        await client.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]})
      }
      await client.detach()
    } else {
      await page.mouse.move(x,y)
      await page.mouse.down()
      await page.mouse.move(x+52,y,{steps:4})
      await page.mouse.up()
    }
  }
  await page.goto(new URL('../dist/midjourney_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await loaded()
  if (!touch) {
    await click('[data-rail]')
    assert.equal(await el('[data-rail]').getAttribute('aria-expanded'),'false')
    await click('[data-rail]')
    assert(await focused('[data-rail]'))
  } else assert(await el('[data-rail]').isHidden())
  await click('[data-view]')
  assert(await el('dialog').isVisible())
  await page.keyboard.press('Escape')
  assert(await focused('[data-view]'))
  await click('[data-view]')
  await click('dialog button')
  await click('[data-page=pick]')
  assert(await el('.mj-empty').isVisible())
  await click('[data-return]')
  await openMenu()
  assert(await focused(choice(0)))
  await page.keyboard.press('End')
  assert(await focused(choice(1)))
  assert.equal(await el(choice(0)).getAttribute('aria-pressed'),'true')
  await page.keyboard.press('Escape')
  assert(await focused(picker))
  await click(picker)
  await click('#scene h2')
  assert(await el('#mj-options').isHidden())
  await click(picker)
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  assert(await focused(picker))
  const [w,h] = await el(frame).evaluate(n=>[n.clientWidth,n.clientHeight])
  assert(Math.abs(w/h-16/9)<.02)
  await click(picker)
  await click(choice(0))
  await click(ux?'[data-alternate]':'[data-zoom="0"]')
  await loaded()
  await drag(frame,.3)
  const [reference,other] = await planes()
  assert.equal(reference[0],1.7)
  assert(reference[1]>0,'Drag did not pan')
  assert.deepEqual(other,ux?reference:[1,0,0])
  await el(frame).press('ArrowUp')
  const moved = await planes()
  assert(moved[0][2]<0)
  if (ux) {
    await click('[data-guide]')
    assert.equal(await el('.mj-plane i').count(),2)
    await click('[data-overlay]')
    await drag('input',.5)
    const share = Number(await el('input').inputValue())
    assert(share>50 && share<100)
    await el('input').press('ArrowLeft')
    assert.equal(Number(await el('input').inputValue()),share-1)
    await click(candidate(1))
    assert.equal(Number(await el('input').inputValue()),share-1)
    const overlay = await planes()
    assert.deepEqual(overlay[0],overlay[1])
    await page.keyboard.press('Escape')
    assert(await el('.mj-wipe').isHidden())
    await click('[data-guide]')
    assert.equal(await el('.mj-plane i').count(),0)
  } else {
    await click('[data-zoom="1"]')
    assert.equal((await planes())[1][0],1.7)
    await click('[data-zoom="1"]')
    await click(candidate(1))
  }
  await loaded()
  assert.deepEqual(await planes(),moved)
  assert.match(await el('.mj-caption-1').innerText(),/Seed 78/)
  await click(ux?'[data-alternate]':'[data-zoom="0"]')
  assert.deepEqual(await planes(),[[1,0,0],[1,0,0]])
  if (ux) await click('[data-overlay]')
  await loaded()
  await el('[data-frame="1"] img').evaluate(img=>img.src='data:image/webp;base64,bad')
  await el('[data-reload="1"]').waitFor()
  assert(await el(pick).isDisabled())
  assert(await el(frame+' img').isVisible())
  assert(await el('.mj-wipe').isHidden())
  await click('[data-reload="1"]')
  await loaded()
  await el('[data-pick]:enabled').waitFor()
  if (ux) assert(await el('.mj-wipe').isVisible())
  await click(pick)
  await loaded()
  assert.equal(await el(pick).innerText(),'Picked')
  await click(candidate(0))
  await click(picker)
  await click(choice(1))
  await click('[data-page=pick]')
  assert.match(await el('.mj-proof').innerText(),/Seed 78 · Square 1:1/)
  const download = page.waitForEvent('download')
  await click('[download]')
  const file = await download
  assert.equal(file.suggestedFilename(),'alpine-light-78.webp')
  assert(readFileSync(await file.path()).equals(readFileSync(new URL('../examples/gallery/midjourney-dusk.webp',import.meta.url))))
  await click('[data-return]')
  await click(pick)
  await click('[data-page=pick]')
  assert.match(await el('.mj-proof').innerText(),/Seed 25 · Wide 16:9/)
  await click('[data-remove]')
  assert(await el('.mj-empty').isVisible())
  await click('[data-page=compare]')
  for (const boundary of [640,641,768,769,1040,1041]) {
    await page.setViewportSize({width:boundary,height:850})
    await openMenu()
    await page.keyboard.press('Escape')
    assert(await focused(picker))
  }
  await page.close()
  console.log('Midjourney',width,ux?'linked':'independent','passed')
}
try {
  for (const width of [1280,390,320]) for (const ux of [false,true]) await inspect(width,ux)
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

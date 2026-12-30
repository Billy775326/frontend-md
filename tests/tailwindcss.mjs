import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280,390,320]) {
    const touch = width < 700
    const page = await browser.newPage({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:785}})
    page.setDefaultTimeout(5000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.tw-lab')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.tw-tools,.tw-stage,.tw-code,.tw-sheet')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#tailwindcss':'../dist/tailwindcss_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Style rules')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Base','Wide','Gap'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/adjacent items/)
        await hit(page.getByRole('button',{name:'Back to grid'}))
        await act('Style rules')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      const verify = async (w,enhanced=ux)=>{
        const wide = w>=768
        const data = await get('iframe').evaluate(frame=>{
          const win = frame.contentWindow
          const grid = frame.contentDocument.querySelector('main')
          const cards = [...grid.children]
          return {
            width:win.innerWidth,
            tracks:win.getComputedStyle(grid).gridTemplateColumns.split(' ').length,
            rows:new Set(cards.map(card=>card.offsetTop)).size,
            bottom:win.innerHeight-cards.at(-1).offsetHeight-cards.at(-1).offsetTop,
            gap:win.getComputedStyle(grid).gap,
          }
        })
        assert.deepEqual(data,{width:w,tracks:wide?3:1,rows:wide?1:3,bottom:12,gap:'16px'})
        assert.equal(await get('.tw-current').innerText(),wide?'md:grid-cols-3':'grid-cols-1')
        assert.equal(await get('[data-result]').innerText(),w+' px · '+(wide?'Three columns':'One column'))
        assert.equal(await get('[data-slide]').count(),enhanced?1:0)
        if (enhanced) assert.equal(await get('[data-slide]').inputValue(),String(w))
        await fits()
      }
      await verify(360)
      await act('md:grid-cols-3')
      assert.match(await get('#tw-inspect').innerText(),/Below 768/)
      await act('Wide · 840 px')
      await verify(840)
      assert.match(await get('#tw-inspect').innerText(),/Applied/)
      await act('grid-cols-1')
      assert.match(await get('#tw-inspect').innerText(),/Overridden at md/)
      if (touch) {
        await act('Actual size')
        const viewport = get('.tw-window')
        assert.equal(await get('[data-scale]').innerText(),'100% view')
        assert(await viewport.evaluate(el=>el.scrollWidth===840&&el.clientWidth<840))
        await viewport.evaluate(el=>el.scrollTo(el.scrollWidth,0))
        assert(await viewport.evaluate(el=>el.scrollLeft>0))
        await act('Fit preview')
        assert.equal(await viewport.evaluate(el=>el.scrollLeft),0)
        await verify(840)
      }
      await act('grid-cols-1')
      assert(await get('#tw-inspect').isHidden())
      await act('Small · 360 px')
      await verify(360)
      if (ux) {
        await act('Measure breakpoint')
        assert(await focused('[data-alternate]'))
        assert.equal(await get('[data-distance]').innerText(),'408 px below md')
        for (const w of [767,768,769,768,767]) {
          await act(w+' px')
          await verify(w)
          assert.equal(await get('[data-distance]').innerText(),w===768?'At md · 768 px':w<768?'1 px below md':'1 px above md')
        }
        const range = get('[data-slide]')
        await range.press('ArrowRight')
        await verify(768)
        await range.press('ArrowLeft')
        await verify(767)
        await range.press('Home')
        await verify(320)
        await range.press('End')
        await verify(1024)
        await hit(range)
        const mid = Number(await range.inputValue())
        assert(mid>320&&mid<1024)
        await verify(mid)
        if (!touch) {
          const rect = await range.boundingBox()
          await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2)
          await page.mouse.down()
          await page.mouse.move(rect.x+rect.width-2,rect.y+rect.height/2,{steps:6})
          await page.mouse.up()
          await verify(1024)
        }
        const input = get('[data-width]')
        await input.fill('768')
        await verify(768)
        for (const invalid of ['','7px','319','1025','767.5',' 800']) {
          await input.fill(invalid)
          assert.equal(await input.getAttribute('aria-invalid'),'true')
          assert.match(await get('[role=alert]').innerText(),/stays at 768/)
          await verify(768)
        }
        await input.press('Escape')
        assert.equal(await input.inputValue(),'768')
        assert.equal(await get('[role=alert]').innerText(),'')
        await act('md:grid-cols-3')
        await page.keyboard.press('Escape')
        assert(await focused('[data-rule="1"]'))
        assert(await get('#tw-inspect').isHidden())
        assert(await get('#tw-measure').isVisible())
        await page.keyboard.press('Escape')
        assert(await focused('[data-alternate]'))
        await act('Measure breakpoint')
        await act('Hide measurements')
        assert(await get('#tw-measure').isHidden())
        if (gallery) {
          await page.click('#before')
          await verify(768,false)
          await page.click('#after')
        }
        if (width===390&&!gallery) for (const w of [1024,621,620,390]) {
          await page.setViewportSize({width:w,height:785})
          await verify(768)
        }
      }
      await act('Style rules')
      await page.keyboard.press('Escape')
      await verify(ux?768:360)
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

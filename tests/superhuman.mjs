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
    const root = page.locator('.sh-mail')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.sh-bill,.sh-reader,.sh-list,.sh-undo,.sh-tools')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#superhuman':'../dist/superhuman_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Invoice guide')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Sender','Review','Retention'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/Paper Club/)
        await hit(page.getByRole('button',{name:'Back to mail'}))
        await act('Invoice guide')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      const north = '[data-mail="NS-031"]'
      const paper = '[data-mail="PC-114"]'
      const selected = async (selector,unread)=>{
        assert.equal(await get(selector).getAttribute('aria-pressed'),'true')
        assert.equal(await get('[data-mail][aria-pressed=true]').count(),1)
        const row = await get(selector).innerText()
        assert(row.includes(unread?'Unread':'Read'))
        assert((await get('.sh-reader').innerText()).includes(unread?'NS-031':'PC-114'))
      }
      const rows = async ()=>get('[data-mail]').evaluateAll(items=>items.map(b=>b.dataset.mail))
      await selected(north,true)
      await act('View invoice')
      assert.match(await get('#sh-invoice').innerText(),/Apr 12/)
      assert.equal(await get('[data-bill]').getAttribute('aria-expanded'),'true')
      await fits()
      await act('Hide invoice')
      assert(await get('#sh-invoice').isHidden())
      await act('Fail next sync')
      await act('Cancel simulated failure')
      await act('Fail next sync')
      await act('Archive')
      assert(await focused('[data-archive]'))
      assert.match(await get('[role=alert]').innerText(),/Archive failed/)
      await selected(north,true)
      assert.equal(await get('[data-undo]').count(),0)
      await fits()
      if (ux) {
        await get('[data-archive]').dispatchEvent('keydown',{key:'e',repeat:true})
        await get('[data-archive]').dispatchEvent('keydown',{key:'e',isComposing:true})
        await page.keyboard.press('Control+e')
        await selected(north,true)
        await page.keyboard.press('e')
      } else await act('Archive')
      assert(await focused('[data-undo]'))
      assert.equal(await get('[role=alert]').count(),0)
      assert.deepEqual(await rows(),[])
      assert.match(await get('.sh-list').innerText(),/No invoices left/)
      await fits()
      if (ux) {
        assert.match(await get('.sh-empty').innerText(),/NS-031/)
        await act('Check All mail')
        assert(await focused('[data-alternate]'))
        assert.match(await get(north).innerText(),/Archived/)
        await selected(north,true)
        await hit(get(paper))
        await selected(paper,false)
        assert.equal(await get('[data-undo]').count(),0)
        await page.keyboard.press('z')
        await act('View invoice')
        assert.match(await get('#sh-invoice').innerText(),/Apr 18/)
        await hit(get(north))
        assert(await get('#sh-invoice').isHidden())
        await page.keyboard.press('Escape')
        assert.deepEqual(await rows(),[])
        assert(await focused('[data-alternate]'))
        await get('[data-alternate]').press('Enter')
        if (gallery) {
          await page.click('#before')
          assert.deepEqual(await rows(),[])
          await page.click('#after')
          await selected(north,true)
        }
      }
      await act('Fail next sync')
      await act('Undo archive')
      assert.match(await get('[role=alert]').innerText(),/Undo failed/)
      assert.match(await get('.sh-undo').innerText(),/North Studio/)
      assert(await focused('[data-undo]'))
      if (ux) await page.keyboard.press('z')
      else await act('Undo archive')
      assert(await focused(north))
      await selected(north,true)
      assert.match(await get('.sh-result').innerText(),/North Studio restored to Invoices · Unread only/)
      await act('All invoices')
      assert.deepEqual(await rows(),['NS-031','PC-114'])
      await hit(get(paper))
      await selected(paper,false)
      if (ux) assert(await get('#sh-invoice').isVisible())
      else await act('View invoice')
      assert.match(await get('#sh-invoice').innerText(),/Apr 18/)
      if (!gallery&&width===390) for (const w of [761,760,521,520,401,400,390]) {
        await page.setViewportSize({width:w,height:785})
        await fits()
      }
      await act('Archive')
      assert(await focused(north))
      assert.match(await get('.sh-undo').innerText(),/Paper Club/)
      await act('Unread only')
      await act('Archive')
      assert.deepEqual(await rows(),[])
      if (ux) {
        await act('Check All mail')
        await hit(get(paper))
        assert.match(await get('.sh-undo').innerText(),/Paper Club/)
        await act('Undo archive')
        assert.deepEqual(await rows(),['PC-114'])
        await selected(paper,false)
        assert(await focused(paper))
        assert.equal(await get('[data-filter="1"]').getAttribute('aria-pressed'),'true')
        await act('Undo archive')
        await selected(north,true)
        assert.deepEqual(await rows(),['NS-031'])
        await act('All invoices')
        await act('Check All mail')
        await act('Back to invoices')
      } else {
        await act('Undo archive')
        await selected(north,true)
        await act('Undo archive')
        await selected(paper,false)
      }
      assert.deepEqual(await rows(),['NS-031','PC-114'])
      assert.equal(await get('[data-undo]').count(),0)
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

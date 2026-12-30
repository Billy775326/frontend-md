import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280,390,320]) {
    const touch = width < 700
    const page = await browser.newPage({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:785},
      permissions:['clipboard-read','clipboard-write']})
    page.setDefaultTimeout(5000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.nx-catalog')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,code,.nx-card,.nx-command,.nx-list')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    const copied = async (key,modules)=>{
      await hit(get('[data-copy="'+key+'"]'))
      await get('.nx-command [role=status]').filter({hasText:'Command copied'}).waitFor()
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'module add '+modules)
    }
    const list = get('.nx-list code')
    const details = n=>hit(get('[data-details="'+n+'"]'))
    const pick = n=>hit(get('[data-pick="'+n+'"]'))
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#nuxt':'../dist/nuxt_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Project setup')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Runtime','Assets','Charts'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('dialog').innerText(),/Responsive photos/)
        await hit(page.getByRole('button',{name:'Back to modules'}))
        await act('Project setup')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      await details(0)
      await copied('image-tools','image-tools')
      await details(0)
      assert.equal(await get('.nx-doc:visible').count(),0)
      await details(1)
      await copied('legacy-charts','legacy-charts')
      await act('Nuxt 4')
      assert(await focused('[data-version="Nuxt 4"]'))
      assert.equal(await get('#nx-doc-1 code').count(),0)
      assert.match(await get('.nx-card').nth(1).innerText(),/Needs version 3/)
      assert.equal(await get('[data-pick="1"]').count(),0)
      await details(2)
      assert.equal(await get('.nx-doc:visible').count(),1)
      assert.equal(await get('#nx-doc-2 code').count(),0)
      await act('Client')
      await copied('pointer-trail','pointer-trail')
      await details(3)
      assert.match(await get('#nx-doc-3').innerText(),/compatibility report/)
      assert.equal(await get('#nx-doc-3 code,[data-pick="3"]').count(),0)
      await page.keyboard.press('Escape')
      assert(await focused('[data-details="3"]'))
      await act('Nuxt 3')
      await act('Server')
      if (ux) {
        await act('Prepare compatible install')
        assert(await focused('[data-alternate]'))
        await copied('list','image-tools legacy-charts')
        await get('[data-version="Nuxt 4"]').press('Enter')
        assert.equal(await list.innerText(),'module add image-tools')
        assert.match(await get('.nx-stale').innerText(),/out of date/)
        assert.match(await get('.nx-list').innerText(),/legacy-charts excluded/)
        await copied('list','image-tools')
        assert.equal(await get('.nx-stale').textContent(),'')
        await pick(0)
        assert.match(await get('.nx-list').innerText(),/Add a compatible module/)
        assert.equal(await get('[data-copy=list]').count(),0)
        await act('Nuxt 3')
        assert.equal(await list.innerText(),'module add legacy-charts')
        await pick(1)
        await pick(0)
        await act('Nuxt 4')
        await act('Nuxt 3')
        assert.equal(await list.innerText(),'module add image-tools')
        await act('Client')
        await pick(2)
        await pick(1)
        await copied('list','image-tools legacy-charts pointer-trail')
        await fits()
        if (width===390&&!gallery) for(const w of [901,900,721,720,471,470,390]) {
          await page.setViewportSize({width:w,height:785})
          await fits()
        }
        await act('Server')
        assert.match(await get('.nx-list').innerText(),/pointer-trail excluded/)
        assert.equal(await list.innerText(),'module add image-tools legacy-charts')
        await act('Close install list')
        assert.equal(await list.count(),0)
        await act('Prepare compatible install')
        await details(1)
        await page.keyboard.press('Escape')
        assert(await list.isVisible())
        await page.keyboard.press('Escape')
        assert(await focused('[data-alternate]'))
        await act('Prepare compatible install')
        await copied('list','image-tools legacy-charts')
        // Resolve an earlier copy after the user has changed framework.
        await page.evaluate(()=>{
          navigator.clipboard.writeText = ()=>new Promise(resolve=>window.finishCopy=resolve)
        })
        await hit(get('[data-copy=list]'))
        assert.equal(await get('[data-copy=list]').getAttribute('aria-busy'),'true')
        await act('Nuxt 4')
        await page.evaluate(()=>window.finishCopy())
        assert.doesNotMatch(await get('.nx-list').innerText(),/Command copied/)
        assert.match(await get('.nx-stale').innerText(),/out of date/)
      } else {
        await details(0)
      }
      await page.evaluate(()=>{
        navigator.clipboard.writeText = ()=>Promise.reject(new DOMException('Denied','NotAllowedError'))
      })
      await hit(get(ux?'[data-copy=list]':'[data-copy=image-tools]'))
      assert.match(await root.innerText(),/Copy unavailable/)
      assert.equal(await page.evaluate(()=>window.getSelection().toString()),'module add image-tools')
      assert(await focused(ux?'.nx-list code':'#nx-doc-0 code'))
      await fits()
      await page.evaluate(()=>{delete navigator.clipboard.writeText})
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

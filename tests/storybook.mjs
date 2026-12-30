import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280,390,320]) {
    const touch = width < 700
    const ctx = await browser.newContext({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:820},
      permissions:['clipboard-read','clipboard-write']})
    ctx.setDefaultTimeout(5000)
    ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)))
    ctx.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const page = await ctx.newPage()
    const root = page.locator('.sb-studio')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,a,code,.sb-workbench,.sb-share')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    async function verify(p,variant,w) {
      const panel = p.locator('.sb-studio')
      assert.equal(await panel.locator('.sb-component').getAttribute('data-state'),variant)
      assert.equal(await panel.locator('.sb-viewport').evaluate(node=>node.clientWidth),w)
      assert.equal(await panel.locator('.sb-component').evaluate(node=>getComputedStyle(node).display),w===640?'flex':'grid')
      assert.equal(await panel.locator('.sb-share code').innerText(),'?state='+variant+'&w='+w)
    }
    async function reproduce(p,w) {
      await verify(p,'error',w)
      await hit(p.getByRole('button',{name:'Retry upload'}))
      await verify(p,'uploading',w)
      assert.equal(await p.locator('.sb-component progress').getAttribute('value'),'48')
      await p.close()
      await page.bringToFront()
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#storybook':'../dist/storybook_design'+(ux?'_ux':'')+'.html'
      const base = new URL(path,import.meta.url)
      await page.goto(base.href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await verify(page,'idle',360)
      await fits()
      await act('Component notes')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Input','Canvas','Recovery'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/One PDF/)
        await hit(page.getByRole('button',{name:'Back to canvas'}))
        await act('Component notes')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      await act('Use sample PDF')
      await act('Simulate failure')
      await verify(page,'error',360)
      await act('Remove file')
      await act('Uploading')
      await act('Cancel upload')
      await act('Complete')
      await act('Start over')
      await act('Default')
      await act('Error variant')
      await act('Hide stories')
      assert(!(await get('#sb-stories').isVisible()))
      await page.keyboard.press('Escape')
      assert(await focused('[data-tree]'))
      await act('Hide stories')
      await act('Show stories')
      const w = ux?640:360
      if (ux) {
        await get('[data-alternate]').press('Enter')
        assert(await focused('[data-alternate]'))
      }
      await verify(page,'error',w)
      if (width===320) {
        await act('Scroll canvas right')
        assert(await get('.sb-scroll').evaluate(el=>el.scrollLeft>0))
        await act('Scroll canvas left')
        assert.equal(await get('.sb-scroll').evaluate(el=>el.scrollLeft),0)
      }
      if (width===390&&!gallery&&ux) for (const size of [786,785,521,520,390]) {
        await page.setViewportSize({width:size,height:820})
        await fits()
      }
      await fits()
      await act('Copy link')
      await get('.sb-share [role=status]').filter({hasText:'Local link copied'}).waitFor()
      const url = await page.evaluate(()=>navigator.clipboard.readText())
      assert.equal(url,await get('.sb-links a').evaluate(el=>el.href))
      const opened = await ctx.newPage()
      await opened.goto(url)
      await reproduce(opened,w)
      const [newTab] = await Promise.all([ctx.waitForEvent('page'),hit(get('.sb-links a'))])
      await reproduce(newTab,w)
      if (ux&&!gallery) {
        const [file] = await Promise.all([page.waitForEvent('download'),act('Save example')])
        assert.equal(file.suggestedFilename(),'upload-error-640.html')
        const local = await file.path()+'.html'
        await file.saveAs(local)
        try {
          assert(!readFileSync(local,'utf8').includes(base.pathname))
          const portable = await ctx.newPage()
          await portable.goto(pathToFileURL(local).href)
          await reproduce(portable,640)
        } finally {
          const {unlinkSync} = await import('node:fs')
          unlinkSync(local)
        }
      }
      await page.evaluate(()=>navigator.clipboard.writeText=()=>Promise.reject(new Error('Denied')))
      await act('Copy link')
      assert.equal(await get('.sb-share input').inputValue(),url)
      assert(await focused('.sb-share input'))
      await page.keyboard.press('Escape')
      assert(await focused('[data-copy]'))
      await page.evaluate(()=>{delete navigator.clipboard.writeText})
      if (ux) await act('Use 360 px canvas')
      await verify(page,'error',360)
      await act('Retry upload')
      await act('Finish upload')
      await verify(page,'complete',360)
      await act('Start over')
      for (const query of ['state=missing&w=360','state=error&w=800','state=error&state=idle&w=640']) {
        const invalid = new URL(base)
        invalid.search = query
        await page.goto(invalid.href)
        assert.match(await get('[role=alert]').innerText(),/Unsupported/)
        assert.equal(await get('.sb-viewport').count(),0)
        await act('Use default story')
        await verify(page,'idle',360)
      }
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await ctx.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

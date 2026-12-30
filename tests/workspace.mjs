import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

// Exercise the shared reference reader and both offline editions before each workflow.
export async function checkWorkspace(config,exercise) {
  const {id,selector,controls,guide,back,entries} = config
  const browser = await acquireBrowser()
  const errors = []
  try {
    for (const width of [1280,390,320]) {
      const touch = width<700
      const page = await browser.newPage({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:785}})
      page.setDefaultTimeout(5000)
      page.on('pageerror',e=>errors.push(e.message))
      page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
      const root = page.locator(selector)
      const get = css=>root.locator(css)
      const hit = item=>touch?item.tap():item.click()
      const act = name=>hit(root.getByRole('button',{name,exact:true}))
      const focused = css=>get(css).evaluate(el=>el===document.activeElement)
      const fits = async ()=>assert(await root.evaluate((el,css)=>
        document.documentElement.scrollWidth<=innerWidth &&
        [el,...el.querySelectorAll(css)].every(node=>!node.clientWidth||node.scrollWidth<=node.clientWidth+1),controls),
        'Overflow at '+page.viewportSize().width)
      for (const gallery of [false,true]) for (const ux of [false,true]) {
        const path = gallery?'../examples/gallery/index.html#'+id:'../dist/'+id+'_design'+(ux?'_ux':'')+'.html'
        await page.goto(new URL(path,import.meta.url).href)
        if (gallery) {
          await page.click('#reset')
          await page.click(ux?'#after':'#before')
        }
        // Both entry points must expose the same edition before the first action.
        assert.equal(await get('[data-alternate]').count(),ux?1:0,
          id+' '+(gallery?'gallery':'file')+' edition mismatch')
        await fits()
        await act(guide)
        if (gallery) {
          if (ux) for (const open of [true,false]) {
            await hit(page.locator('[data-expand]'))
            assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
          }
          for (const [i,name] of entries.entries()) {
            await hit(page.locator('[data-entry="'+i+'"]'))
            assert.equal(await page.locator('.reader h3').innerText(),name)
          }
          await hit(page.locator('.reader [data-view=main]'))
        } else {
          assert.deepEqual(await page.locator('#brief p strong').allTextContents(),entries)
          await hit(page.getByRole('button',{name:back}))
          await act(guide)
          await page.keyboard.press('Escape')
        }
        assert(await focused('[data-view]'))
        await exercise({page,root,get,hit,act,focused,fits,gallery,ux,width,touch})
        await fits()
        assert.deepEqual(errors,[])
        console.log(id,width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
      }
      await page.close()
    }
  } finally {
    await releaseBrowser(browser)
  }
}

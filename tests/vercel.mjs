import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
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
    const root = page.locator('.vc-project')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.vc-live,.vc-build,.vc-plan,.vc-columns,code')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#vercel':'../dist/vercel_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Project details')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Production','Preview','Review'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/main branch/)
        await hit(page.getByRole('button',{name:'Back to deployments'}))
        await act('Project details')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      const live = async (id='a15d0bee')=>assert.equal(await get('[data-live]').innerText(),'main · '+id)
      const previous = '[data-open="2"]'
      const latest = '[data-open="1"]'
      const save = async expectedLive=>{
        const [file] = await Promise.all([page.waitForEvent('download'),hit(root.getByRole('link',{name:'Save local plan'}))])
        assert.equal(file.suggestedFilename(),'atlas-71cb320e.json')
        assert.deepEqual(JSON.parse(readFileSync(await file.path(),'utf8')),{
          project:'Atlas',branch:'fix/nav',source:'71cb320e',expectedLive,destination:'atlas.example.com',
        })
        await live(expectedLive)
      }
      await live()
      await act('Inspect latest')
      assert(await focused(latest))
      await act('Search')
      assert.match(await get('.vc-mesh').innerText(),/Search the trail guide/)
      await act('Saved')
      await act('Explore')
      await act('Inspect previous')
      assert(await focused(previous))
      assert.equal(await get('[data-screen=Search]').count(),0)
      assert.match(await get('.vc-preview').innerText(),/Commit 71cb320e/)
      await live()
      await act('Saved')
      assert.match(await get('.vc-mesh').innerText(),/2 saved trails/)
      await fits()
      if (ux) {
        assert.match(await get('.vc-summary').innerText(),/Preview only · Saved/)
        await act('Compare environments')
        assert(await focused('[data-alternate]'))
        assert.deepEqual(await get('[role=table] [role=row]').last().locator('span').allTextContents(),['Saved','Absent','Added'])
        await act('Review promotion')
        assert(await focused('[data-cancel]'))
        await act('Cancel review')
        assert(await focused('[data-review]'))
        assert.equal(await get('a[download]').count(),0)
        await act('Review promotion')
        await save('a15d0bee')
        await act('Inspect latest')
        assert.equal(await get('a[download]').count(),0)
        assert.match(await get('.vc-check').innerText(),/Review cleared/)
        await act('Inspect previous')
        await act('Review promotion')
        await act('Simulate production update')
        await live('a15d9f70')
        assert(await focused('[data-review]'))
        assert.match(await get('[role=alert]').innerText(),/a15d0bee.*a15d9f70/)
        assert.match(await get('.vc-summary').innerText(),/Missing from preview · Guides/)
        assert.deepEqual(await get('[role=table] [role=row]').last().locator('span').allTextContents(),['Guides','Visible','Removed'])
        assert.equal(await get('a[download]').count(),0)
        await fits()
        if (!gallery&&width===390) for (const w of [651,650,401,400,390]) {
          await page.setViewportSize({width:w,height:785})
          await fits()
        }
        if (gallery) {
          await page.click('#before')
          assert.equal(await get('.vc-plan').count(),0)
          await live('a15d9f70')
          await page.click('#after')
        }
        await act('Project details')
        await page.keyboard.press('Escape')
        assert.equal(await get('a[download]').count(),0)
        await act('Restore sample production')
        await live()
        assert.equal(await get('a[download]').count(),0)
        await act('Simulate production update')
        await act('Review updated target')
        await save('a15d9f70')
        await page.keyboard.press('Escape')
        assert(await focused('[data-review]'))
        await page.keyboard.press('Escape')
        assert(await focused('[data-alternate]'))
        await page.keyboard.press('Escape')
        assert(await focused(previous))
        await act('Restore sample production')
        await act('Compare environments')
        await act('Close environment diff')
        await act('Inspect previous')
      } else {
        assert.equal(await get('a[download],[data-review],[data-advance]').count(),0)
        await page.keyboard.press('Escape')
        assert(await focused(previous))
        await get(previous).press('Enter')
      }
      await act('Close preview')
      assert(await focused(previous))
      assert.equal(await get('.vc-preview').count(),0)
      await live()
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

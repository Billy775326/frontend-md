import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'

const browser = await acquireBrowser()
const errors = []
try {
  for(const width of [1280,390,320]) {
    const touch = width < 700
    const page = await browser.newPage({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:785}})
    page.setDefaultTimeout(5000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.gl-pipe')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=> assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,pre,.gl-job,.gl-plan')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    const statuses = async (...expected)=>{
      const actual = await get('[data-job] span:last-child').allInnerTexts()
      assert.deepEqual(actual.map(s=>s.split(' ').pop()),['Passed',...expected])
    }
    for(const gallery of [false,true]) for(const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#gitlab':
        '../dist/gitlab_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if(gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await statuses('Failed','Blocked','Blocked')
      await fits()
      await act('Pipeline details')
      if(gallery) {
        if (ux) {
          await hit(page.locator('[data-expand]'))
          await hit(page.locator('[data-expand]'))
        }
        for(const i of [0,1,2]) await hit(page.locator('[data-entry="'+i+'"]'))
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        await hit(page.getByRole('button',{name:'Back to pipeline'}))
        await act('Pipeline details')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      for(const [i,content] of ['Saved artifact','Expected input','rendering examples','creating the archive'].entries()) {
        await hit(get('[data-job="'+i+'"]'))
        assert((await get('pre').innerText()).includes(content))
      }
      if (ux) {
        await act('Inspect prerequisite · Tests')
        assert(await focused('[data-job="1"]'))
        await act('Inspect prerequisite · Build')
        assert.equal(await get('[data-parent]').count(),0)
        await act('Trace blockers')
        assert.match(await get('.gl-paths').innerText(),/Tests → Docs/)
      }
      await act('Preview retry')
      if (ux) assert.deepEqual(await get('.gl-plan strong').allInnerTexts(),['Tests','Docs','Package'])
      assert(await focused('.gl-scope h3'))
      await act('Cancel retry')
      await statuses('Failed','Blocked','Blocked')
      assert(await focused('[data-preview]'))
      if(ux) await act('Hide dependencies')
      await get('[data-preview]').press('Enter')
      await page.keyboard.press('Escape')
      assert(await focused('[data-preview]'))
      await act('Preview retry')
      await act('Start 3 jobs')
      await statuses('Running','Blocked','Blocked')
      assert.equal(await get('[data-confirm],[data-preview]').count(),0)
      await act('Advance runner')
      await statuses('Passed','Running','Running')
      await act('Advance runner')
      await statuses('Passed','Passed','Passed')
      assert.match(await get('.gl-scope').innerText(),/Build was reused/)
      await act('Restart exercise')
      assert(await focused('[data-job="1"]'))
      await act('Preview retry')
      await act('Simulate Tests passing elsewhere')
      assert.equal(await get('[data-confirm]').count(),0)
      assert.match(await get('[role=alert]').innerText(),/plan changed/)
      await statuses('Passed','Ready','Ready')
      if(gallery) {
        await page.click(ux?'#before':'#after')
        await page.click(ux?'#after':'#before')
        assert.equal(await get('[data-confirm]').count(),0)
      }
      await act('Refresh scope')
      assert.match(await get('.gl-scope').innerText(),/2 jobs in scope/)
      if(ux) {
        assert.deepEqual(await get('.gl-plan strong').allInnerTexts(),['Docs','Package'])
        await act('Show dependencies')
        if(width===390) for(const w of [941,940,641,640,390]) {
          await page.setViewportSize({width:w,height:785})
          await fits()
        }
      }
      await fits()
      await act('Start 2 jobs')
      await statuses('Passed','Running','Running')
      await act('Advance runner')
      await statuses('Passed','Passed','Passed')
      assert.match(await get('.gl-scope').innerText(),/Build and Tests were reused/)
      await hit(get('[data-job="3"]'))
      assert.match(await get('pre').innerText(),/Archive ready/)
      await act('Restart exercise')
      await statuses('Failed','Blocked','Blocked')
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'

const browser = await acquireBrowser()
const errors = []
try {
  for(const width of [1280,390,320]) {
    const touch = width < 700
    const page = await browser.newPage({
      locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:760},
      colorScheme:width===390?'dark':'light',
    })
    page.setDefaultTimeout(5500)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.gi-thread')
    const get = s=>root.locator(s)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = s=>get(s).evaluate(el=>document.activeElement===el)
    const fits = async () => assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.gi-comment,dialog,.gi-demo')].every(node=>
        !node.clientWidth || node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for(const gallery of [false,true]) for(const ux of [false,true]) {
      const file = new URL(gallery?'../examples/gallery/index.html#github':
        '../dist/github_design'+(ux?'_ux':'')+'.html',import.meta.url).href
      await page.goto(file)
      if(gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Issue details')
      if(gallery) {
        if(ux) {
          await hit(page.locator('[data-expand]'))
          await hit(page.locator('[data-expand]'))
        }
        for(const i of [0,1,2]) await hit(page.locator('[data-entry="'+i+'"]'))
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        await hit(page.getByRole('button',{name:'Back to issue'}))
        await act('Issue details')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      await act('Reveal layout reply')
      if(ux) {
        await act('Jump to Jo')
        assert(await focused('[data-alternate]'))
        assert.equal(new URL(page.url()).hash,gallery?'#github':'#comment-18')
        assert.match(await get('.gi-jo').innerText(),/Linked reply · Comment 18/)
        await act('Return to thread')
        assert.equal(await get('.gi-jo').count(),0)
        assert(await focused('[data-alternate]'))
        assert.match(await get('.gi-next').innerText(),/Comment 21/)
        await act('Open comment 19')
        assert(await focused('[data-dismiss]'))
        assert.match(await get('.gi-parent').innerText(),/Comment 19 was removed/)
        await fits()
        await act('Dismiss notice')
        assert(await focused('[data-missing]'))
      }
      await act('Reveal 2 replies')
      if(ux) await act('Jump to Jo')
      await act('Try the reproduction')
      const rows = get('[data-task]')
      assert.equal(await rows.count(),3)
      for(const id of [41,42]) {
        await hit(get('[data-task="'+id+'"]'))
        assert.match(await get('dialog').innerText(),new RegExp('Task #'+id))
        await act('Close details')
        await get('[data-task="'+id+'"]:focus').waitFor()
        assert.equal(await get('.gi-demo [role=status]').innerText(),
          'Returned to #'+id+' · Result '+(id-40))
      }
      const filter = root.getByRole('checkbox',{name:'Open tasks only'})
      await hit(filter)
      assert(await filter.isChecked())
      assert.equal(await rows.count(),2)
      assert.equal(await rows.nth(1).getAttribute('data-task'),'43')
      await rows.nth(1).press('Enter')
      assert.match(await get('dialog h4').innerText(),/Keep keyboard focus/)
      await fits()
      await page.keyboard.press('Escape')
      await get('[data-task="43"]:focus').waitFor()
      assert.match(await get('.gi-demo [role=status]').innerText(),/Returned to #43 · Result 2/)
      if (ux && !gallery) {
        // Reopen immediately so a late close cannot steal focus from the next task.
        for (const id of [41,43,41,43]) {
          await get('[data-task="'+id+'"]').press('Enter')
          await page.keyboard.press('Escape')
          assert(await focused('[data-task="'+id+'"]'))
          assert.equal(await get('.gi-demo [role=status]').innerText(),
            'Returned to #'+id+' · Result '+(id===43?2:1))
        }
      }
      if(ux && width===390) {
        for(const w of [681,680,320,390]) {
          await page.setViewportSize({width:w,height:760})
          await fits()
        }
      }
      await act('Hide reproduction')
      await act('Try the reproduction')
      assert(await filter.isChecked())
      await page.keyboard.press('Escape')
      assert(await focused('[data-demo]'))
      if(ux) {
        await act('Return to thread')
        assert(await get('.gi-jo').isVisible())
        assert.equal(await get('.gi-jo').getAttribute('data-linked'),'false')
      }
      await act('Collapse resolved thread')
      assert(await focused('[data-thread]'))
      assert.equal(await get('.gi-reply').count(),0)
      assert.match(await get('.gi-next').innerText(),/Comment 21/)
      await act('Hide layout reply')
      await fits()
      if(!gallery && ux) {
        await page.goto(file+'#comment-18')
        await get('.gi-jo[data-linked=true]').waitFor()
        await page.reload()
        await get('[data-alternate]:focus').waitFor()
        assert(await get('[data-alternate]').evaluate(el=>{
          const r = el.getBoundingClientRect()
          return r.top>=0 && r.bottom<=innerHeight
        }))
        await act('Return to thread')
        await page.goBack()
        await get('.gi-jo[data-linked=true]').waitFor()
        await page.goForward()
        await get('.gi-jo').waitFor({state:'detached'})
        await page.goto(file+'#comment-19')
        await get('[data-dismiss]:focus').waitFor()
        assert.equal(await get('.gi-jo').count(),0)
        await page.keyboard.press('Escape')
        assert.equal(new URL(page.url()).hash,'')
      }
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

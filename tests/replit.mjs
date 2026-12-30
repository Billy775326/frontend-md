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
    const root = page.locator('.rl-notebook')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const brief = get('#rl-brief')
    const log = get('.rl-log')
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('textarea,button,pre,.rl-prompt,.rl-report,.rl-tile')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    async function check(id,expected) {
      assert.equal(await get('.rl-tile p').innerText(),'Workspace #'+id+' · Ready')
      assert.equal(await get('.rl-report h3').innerText(),expected)
    }
    async function response(workspace,text) {
      assert.deepEqual(JSON.parse(await get('.rl-response pre').textContent()),{workspace,port:3000,brief:text})
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#replit':'../dist/replit_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await check(8,'Port 3001 unavailable')
      await fits()
      await act('Environment')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Template','Project root','Preview'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/Node HTTP service/)
        await hit(page.getByRole('button',{name:'Back to workspace'}))
        await act('Environment')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      const original = '\nWeek 8\n<entry> & '+ 'B'.repeat(140)
      await brief.fill(original)
      if (ux) {
        await act('Show launch history')
        assert(await focused('[data-alternate]'))
        assert.equal(await log.innerText(),'workspace_8\nAttempt 1 · Port 3001 busy')
        await act('Hide history')
        assert.equal(await log.count(),0)
        await act('Show launch history')
      }
      await get('[data-action]').press('Enter')
      await check(8,'Running on port 3000')
      assert.equal(await brief.inputValue(),original)
      if (ux) assert.match(await log.innerText(),/Attempt 2 · Listening on 3000/)
      await act('Open preview')
      assert(await focused('.rl-response h4'))
      await response(8,original)
      await fits()
      await act('Close preview')
      assert(await focused('[data-action]'))
      await act('Replay failure')
      if (ux) assert.doesNotMatch(await log.innerText(),/Attempt 2/)
      await act('Simulate lost retry response')
      await check(8,'Retry status unknown')
      assert.equal(await get('[data-action]').innerText(),'Check running process')
      assert.equal(await get('[data-lost],[data-replay]').count(),0)
      if (ux) assert.match(await log.innerText(),/Awaiting verification/)
      const changed = 'Chemistry notes'
      await brief.fill(changed)
      await act('Field notes')
      assert.equal(await log.count(),0)
      assert.equal(await get('.rl-report h3').innerText(),'Not created')
      await brief.fill('  ')
      await act('Create workspace')
      assert(await focused('#rl-brief'))
      assert.equal(await brief.getAttribute('aria-invalid'),'true')
      await brief.fill('Day 1')
      assert.equal(await get('[role=alert]').count(),0)
      await act('Create workspace')
      assert.equal(await get('.rl-report h3').innerText(),'Preparing Node environment')
      await brief.fill('Day 2')
      await act('Notebook API')
      await check(8,'Retry status unknown')
      assert.equal(await brief.inputValue(),changed)
      await act('Check running process')
      await check(8,'Running on port 3000')
      assert.match(await get('.rl-changed').innerText(),/Draft changed/)
      if (ux) assert.equal(await log.innerText(),'workspace_8\nAttempt 1 · Port 3001 busy\nAttempt 2 · Listening on 3000')
      await act('Open preview')
      await response(8,original)
      await brief.fill('')
      await act('Run latest draft')
      assert(await focused('#rl-brief'))
      await response(8,original)
      await brief.fill(changed)
      await act('Run latest draft')
      await response(8,changed)
      assert(!(await get('[data-update]').isVisible()))
      if (ux) assert.match(await log.innerText(),/Attempt 3 · Updated on 3000/)
      if (!gallery && width===390) for (const w of [761,760,471,470,390]) {
        await page.setViewportSize({width:w,height:785})
        await fits()
      }
      await act('Field notes')
      assert.equal(await brief.inputValue(),'Day 2')
      await act('Finish setup')
      await check(12,'Ready for first run')
      await act('Start first run')
      await check(12,'Port 3001 unavailable')
      if (ux) {
        await act('Show launch history')
        assert.equal(await log.innerText(),'workspace_12\nAttempt 1 · Port 3001 busy')
      }
      await act('Retry first run')
      await act('Open preview')
      await response(12,'Day 2')
      await act('Notebook API')
      await response(8,changed)
      await page.keyboard.press('Escape')
      assert.equal(await get('.rl-response').count(),0)
      if (ux) {
        await page.keyboard.press('Escape')
        assert(await focused('[data-alternate]'))
        assert.equal(await log.count(),0)
      }
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

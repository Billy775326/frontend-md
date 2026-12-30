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
    const root = page.locator('.lv-studio')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const brief = get('#lv-brief')
    const value = get('#lv-value')
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.lv-row,.lv-pages,.lv-copy,.lv-paper,textarea')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#lovable':
        '../dist/lovable_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Project notes')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Members','Library','Meetings'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('dialog').innerText(),/six readers/)
        await hit(page.getByRole('button',{name:'Back to studio'}))
        await act('Project notes')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      await brief.fill('   ')
      await act(ux?'Review outline':'Create prototype')
      assert(await focused('#lv-brief'))
      assert.equal(await brief.getAttribute('aria-invalid'),'true')
      assert.match(await get('[role=alert]').innerText(),/Describe/)
      const draft = '\nReading club <chapter> & book notes\n'+ 'Friday discussions. '.repeat(20) + 'A'.repeat(140)
      await brief.fill(draft)
      assert.equal(await get('[role=alert]').count(),0)
      await brief.evaluate(el=>{el.setSelectionRange(10,17);el.scrollTop=22})
      await act('Try a sample')
      assert.equal(await get('textarea,[data-create]').count(),0)
      assert.match(await get('.lv-paper').innerText(),/two neighbors/)
      await fits()
      if (ux) {
        assert.equal(await get('.lv-hold p').textContent(),draft)
        for (const [name,fragment] of [['Actions','map our beds'],['Timing','day before'],['Audience','two neighbors']]) {
          await act(name)
          assert((await get('mark').innerText()).includes(fragment))
          assert.equal(await get('[data-hint][aria-pressed=true]').innerText(),name)
        }
        await act('Review outline')
        assert(await focused('[data-alternate]'))
        assert.match(await get('.lv-pages').innerText(),/Planting dates/)
        assert.equal(await get('[data-create],[data-include]').count(),0)
        await fits()
        await page.keyboard.press('Escape')
        assert(await focused('[data-alternate]'))
        await act('Review outline')
        await act('Return to editing')
      }
      await act('Back to my brief')
      assert(await focused('#lv-brief'))
      assert.equal(await brief.inputValue(),draft)
      assert.deepEqual(await brief.evaluate(el=>[el.selectionStart,el.selectionEnd]),[10,17])
      assert.equal(await brief.evaluate(el=>el.scrollTop),22)
      await get('[data-sample]').press('Enter')
      await page.keyboard.press('Escape')
      assert.equal(await brief.inputValue(),draft)
      await act('Simulate next build failure')
      await act('Cancel simulated failure')
      await act('Simulate next build failure')
      if (ux) {
        await act('Review outline')
        assert.equal(await get('.lv-copy').textContent(),draft)
        assert.doesNotMatch(await get('.lv-pages').innerText(),/Beds|Planting dates|Reminders/)
        await act('Include Notes')
        await act('Include Next meeting')
        assert.match(await get('[role=status]').innerText(),/^1 page /)
        await act('Include Notes')
        assert.match(await get('[role=status]').innerText(),/^2 pages /)
        if (!gallery && width===390) for (const w of [641,640,421,420,390]) {
          await page.setViewportSize({width:w,height:785})
          await fits()
        }
        await act('Return to editing')
        await act('Try a sample')
        await act('Review outline')
        await act('Back to my brief')
        await act('Review outline')
        assert.equal(await get('[data-include="2"]').getAttribute('aria-pressed'),'false')
      }
      await fits()
      await act('Create prototype')
      assert(await focused('#lv-brief'))
      assert.match(await get('[role=alert]').innerText(),/interrupted/)
      assert.equal(await brief.inputValue(),draft)
      const final = 'A Friday reading club for six readers.'
      await brief.fill(final)
      if (ux) {
        await act('Review outline')
        assert.equal(await get('[data-include="2"]').getAttribute('aria-pressed'),'false')
      }
      await act('Retry prototype')
      assert(await focused('h2'))
      assert.equal(await get('.lv-copy').textContent(),final)
      assert.doesNotMatch(await root.innerText(),/sowing|Planting dates|neighbors/)
      assert.equal(await get('[data-page]').count(),ux?2:3)
      await value.fill('A Tale of Two Cities')
      await act('Notes')
      await value.fill('Discuss the ending')
      if (!ux) {
        await act('Next meeting')
        await value.fill('Friday at noon')
      }
      await act('Reading list')
      assert.equal(await value.inputValue(),'A Tale of Two Cities')
      await act('Notes')
      assert.equal(await value.inputValue(),'Discuss the ending')
      await fits()
      await act('Edit brief')
      assert.equal(await brief.inputValue(),final)
      if (ux) {
        await act('Review outline')
        await act('Include Next meeting')
      }
      await act('Create prototype')
      await act('Next meeting')
      assert.equal(await value.inputValue(),ux?'Saturday at 10 am':'Friday at noon')
      await page.keyboard.press('Escape')
      assert.equal(await brief.inputValue(),final)
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280,390,320]) for (const ux of [false,true]) {
    const touch = width < 768
    const page = await browser.newPage({offline:true,locale:'zh-CN',isMobile:touch,hasTouch:touch,viewport:{width,height:844}})
    page.setDefaultTimeout(3500)
    page.on('pageerror',error => errors.push(error.message))
    await page.goto(new URL('../dist/jobright_design' + (ux ? '_ux' : '') + '.html',import.meta.url).href)
    const get = selector => page.locator(selector)
    const tap = async selector => touch ? get(selector).tap() : get(selector).click()
    const press = key => page.keyboard.press(key)
    const focused = selector => get(selector).evaluate(el=>el === document.activeElement)
    const jobs = () => get('[data-job]').evaluateAll(items=>items.map(node=>node.dataset.job))
    const fits = async () => assert(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth &&
      [...document.querySelectorAll('.jr-pop:not([hidden])')].every(el=>{
        const r = el.getBoundingClientRect()
        return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight
      })), 'Overflow at ' + page.viewportSize().width)
    const choose = async (key,index) => {
      await tap('[data-filter=' + key + ']')
      await fits()
      await tap('#jr-' + key + ' [data-option="' + index + '"]')
      assert(await focused('[data-filter=' + key + ']'))
    }
    const field = '[data-job=field] '
    const paper = '[data-job=paper] '
    const orbit = '[data-job=orbit] '
    const saved = '.jr-lists [data-list=Saved]'
    const matches = '.jr-lists [data-list=Matches]'
    const hidden = '.jr-lists [data-list=Hidden]'
    const undo = '[data-undo]'
    const all = ['field','paper','north','orbit']
    const fit = '[data-alternate]'
    assert.deepEqual(await jobs(),all)
    await tap('[data-view]')
    assert(await get('#brief').isVisible())
    await tap('#brief button')
    assert(await focused('[data-view]'))
    await tap('[data-view]')
    await press('Escape')
    assert(await get('#brief').isHidden())
    for (const key of ['model','level']) {
      const trigger = '[data-filter=' + key + ']'
      await tap(trigger)
      await fits()
      await press('End')
      assert(await focused('#jr-' + key + ' [data-option="2"]'))
      await press('Escape')
      assert(await focused(trigger))
      await tap(trigger)
      await tap('.jr-kicker')
      assert(await get('#jr-'+key).isHidden())
      await get(trigger).press('ArrowDown')
      await press('ArrowDown')
      await press('Enter')
      await tap(trigger)
      assert(await focused('#jr-' + key + ' [data-option="1"]'))
      await press('Home')
      await press('Enter')
      assert.deepEqual(await jobs(),all)
    }
    await choose('model',2)
    await choose('level',2)
    assert.deepEqual(await jobs(),[])
    await tap('.jr-empty [data-clear]')
    await choose('model',1)
    await fits()
    assert.deepEqual(await jobs(),['field','paper','orbit'])
    if (ux) {
      await tap('[data-limit]')
      assert.deepEqual(await jobs(),['field'])
      await tap('[data-limit]')
      await tap(fit)
      assert((await get(paper+'.jr-evidence').textContent()).includes('Accessible forms'))
      assert((await get(orbit+'.jr-status').textContent()).includes('Over your'))
      await press('Escape')
      assert.equal(await get('.jr-evidence').count(),0)
      await tap(fit)
    }
    await tap(field+'[data-details]')
    await press('Escape')
    assert.equal(await get(field+'.jr-description').count(),0)
    await tap(field+'[data-details]')
    await tap(field+'[data-save]')
    assert.equal(await get(saved+' span').innerText(),'1')
    const dismissField = get(field+'[data-dismiss]')
    await dismissField.evaluate(button=>button.scrollIntoView({block:'center'}))
    const before = await dismissField.boundingBox()
    await tap(field+'[data-dismiss]')
    assert.deepEqual(await jobs(),['paper','orbit'])
    assert.equal(await get(saved+' span').innerText(),'0')
    assert(await focused(paper+'h4'))
    assert(!(await get('.jr-results').innerText()).includes('Trail planner'))
    assert((await get('.jr-notice').innerText()).includes('1 job hidden'))
    if (ux) {
      await choose('model',2)
      await tap(undo)
    } else {
      await tap('.jr-notice button')
      await tap(field+'[data-restore]')
    }
    assert(await focused(field+'[data-dismiss]'))
    const after = await dismissField.boundingBox()
    assert(Math.abs(after.y - before.y) <= 2, 'Restoring a job lost its reading position')
    assert.deepEqual(await jobs(),['field','paper','orbit'])
    assert(await get(field+'.jr-description').isVisible())
    if (ux) assert(await get(field+'.jr-evidence').isVisible())
    await tap(field+'[data-details]')
    await tap(saved)
    assert.deepEqual(await jobs(),['field'])
    await tap(field+'[data-dismiss]')
    assert.deepEqual(await jobs(),[])
    assert.equal(await get('.jr-empty h3').textContent(),'All matching jobs are hidden.')
    if (ux) await tap(undo)
    else {
      await tap(hidden)
      await tap(field+'[data-restore]')
    }
    assert.deepEqual(await jobs(),['field'])
    await tap(field+'[data-save]')
    assert.deepEqual(await jobs(),[])
    await tap('.jr-empty button')
    await tap('.jr-filters [data-clear]')
    await tap(orbit+'[data-dismiss]')
    assert(await focused('[data-retry]'))
    assert((await jobs()).includes('orbit'))
    await tap('[data-retry]')
    assert(!(await jobs()).includes('orbit'))
    if (ux) {
      assert(await get(undo).evaluate(el => {
        const r = el.getBoundingClientRect()
        return r.top >= 0 && r.bottom <= innerHeight
      }), 'Recovery must be visible at the end of the list')
      await tap(paper+'[data-dismiss]')
      await tap(undo)
      assert.deepEqual(await jobs(),['field','paper','north'])
      await tap(undo)
    } else {
      await tap(hidden)
      await tap(orbit+'[data-restore]')
    }
    assert.deepEqual(await jobs(),all)
    await tap(hidden)
    assert.deepEqual(await jobs(),[])
    await tap('.jr-empty button')
    assert(await focused(matches))
    if (!touch) {
      for (const w of [1200,991,990,791,790,576,575,376,375,320]) {
        await page.setViewportSize({width:w,height:640})
        await tap('[data-filter=level]')
        await fits()
        await press('Escape')
      }
    }
    await page.close()
    console.log(width,ux?'UX':'DESIGN','passed')
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

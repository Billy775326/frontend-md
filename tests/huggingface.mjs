import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
const hashes = {
  a19: 'a19c58be1228f5794d0aba09af0130c39c4cbb2f',
  a18: 'a18d749b92985ca4c7d29665de08cd1d3db3faf3',
  b22: 'b22f51a6eb3407bc8662d8f82eefefc8a15e6729',
  b21: 'b21e533d50a49df866132efe513991a70e094ec4',
}
try {
  for (const ux of [false,true]) for (const width of [1280,390,320]) {
    const touch = width < 768
    const page = await browser.newPage({offline:true, hasTouch:touch, isMobile:touch, locale:'zh-CN',
      viewport:{width,height:844}, permissions:['clipboard-read','clipboard-write']})
    page.setDefaultTimeout(3500)
    page.on('pageerror',e => errors.push(e.message))
    const url = new URL('../dist/huggingface_design' + (ux ? '_ux' : '') + '.html',import.meta.url)
    await page.goto(url.href)
    const get = selector => page.locator(selector)
    const click = async selector => {
      if (touch) await get(selector).tap()
      else await get(selector).click()
    }
    const focused = selector => get(selector).evaluate(el => el === document.activeElement)
    const fits = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
      [...document.querySelectorAll('.hf-popup:not([hidden])')].every(el => {
        const rect = el.getBoundingClientRect()
        return rect.left >= 0 && rect.right <= innerWidth
      })), 'Overflow at ' + page.viewportSize().width)
    const current = async (owner,tag) => {
      assert.equal(await get('h2').first().textContent(),owner + '/atlas')
      assert.equal(await get('.hf-reference code').textContent(),owner + '/atlas@' + tag)
      assert.equal(await get('.hf-tags span').last().textContent(),'License: ' + (owner === 'field' ? 'MIT' : 'Apache-2.0'))
      if (await get('pre').count()) {
        const text = await get('pre').textContent()
        assert(text.includes('repo_id="' + owner + '/atlas"'))
        assert(text.includes('revision="' + hashes[tag] + '"'))
      }
      await fits()
    }
    const picker = '[data-picker]'
    const search = '.hf-search input'
    const code = '.hf-cta'
    const field = '[data-repo="1"]'
    const studio = '[data-repo="0"]'
    const previous = '[data-release="1"]'
    const popup = '#hf-releases'
    const options = '.hf-search .hf-popup'
    const press = key => page.keyboard.press(key)
    await current('studio','a19')
    await click('[data-view]')
    assert(await get('#brief').isVisible())
    await click('#brief button')
    assert(await focused('[data-view]'))
    await click('[data-view]')
    await press('Escape')
    assert(await get('#brief').isHidden())
    await click(search)
    await get(search).fill('unknown')
    assert(await get('[data-empty]').isVisible())
    await press('Enter')
    await press('Escape')
    assert(await get(options).isHidden())
    assert.equal(await get(search).inputValue(),'unknown')
    await get(search).fill('atlas')
    await fits()
    await press('ArrowDown')
    assert.equal(await get(search).getAttribute('aria-activedescendant'),'hf-option-1')
    await press('Enter')
    await current('field','b22')
    assert(await focused(search))
    await click(search)
    await click('[data-match="0"]')
    await current('studio','a19')
    await click(search)
    await click('.brandbar strong')
    assert(await get(options).isHidden())
    await click(picker)
    await fits()
    assert(await focused('[data-release="0"]'))
    await press('End')
    assert(await focused(previous))
    await press('Escape')
    assert(await focused(picker))
    await click(picker)
    await click('.brandbar strong')
    assert(await get(popup).isHidden())
    await click(code)
    assert(await focused(code))
    if (!ux) {
      assert((await get('pre').textContent()).includes('revision="main"'))
      await click('[data-pin]')
      assert(await get('[data-pin]').isChecked())
    }
    await current('studio','a19')
    await click(field)
    await current('field','b22')
    assert.equal(await get('tbody tr:nth-child(2) td').allTextContents().then(values=>values.join('/')),ux ? '86%/96%' : '96%')
    for (const [which,value] of [['ref','field/atlas@b22'],['code',await get('pre').textContent()]]) {
      await click(`[data-copy="${which}"]`)
      await page.getByText('Copied field/atlas@b22',{exact:true}).first().waitFor()
      await page.waitForFunction(async expected => await navigator.clipboard.readText() === expected, value)
    }
    await click(picker)
    await click(previous)
    assert(await get('.hf-alert').isVisible())
    assert(await get('[data-copy=ref]').isDisabled())
    assert(await get(code).isDisabled())
    assert.equal(await get('pre').count(),0)
    assert(!(await get('.hf-hub').innerText()).includes(hashes.b22))
    await click('[data-latest]')
    await current('field','b22')
    await get(picker).press('ArrowDown')
    await press('ArrowDown')
    await press('Enter')
    await click('[data-retry]')
    await current('field','b21')
    await click('[data-tab="1"]')
    assert((await get('.hf-content').innerText()).includes(hashes.b21))
    await click(studio)
    await current('studio','a19')
    await click(picker)
    await click(previous)
    await click('[data-retry]')
    await current('studio','a18')
    await click(field)
    await current('field','b21')
    await click('[data-tab="0"]')
    await click(picker)
    await click('[data-release="0"]')
    await current('field','b22')
    await press('Escape')
    assert(await get('pre').isHidden())
    assert(await focused(code))
    await click(code)
    await page.evaluate(() => Object.defineProperty(navigator,'clipboard',{value:undefined}))
    for (const which of ['code','ref']) {
      await click(`[data-copy="${which}"]`)
      const area = get('textarea').last()
      const expected = which === 'code' ? await get('pre').textContent() : 'field/atlas@b22'
      assert.equal(await page.evaluate(() => document.activeElement.value),expected)
      assert.equal(await page.evaluate(() => document.activeElement.selectionEnd),expected.length)
      await fits()
      await click(code)
      assert.equal(await area.count(),0)
      if (which === 'code') await click(code)
    }
    if (width === 1280) {
      await page.evaluate(() => { atlasModels[1].owner = 'international-support-engineering-team'.repeat(3); draw() })
      for (const w of [951,950,761,760,566,565,356,355,320]) {
        await page.setViewportSize({width:w,height:780})
        await click(picker)
        await fits()
        await press('Escape')
      }
    }
    await page.close()
    console.log(width,ux ? 'Pinned preview' : 'Model card','passed')
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ offline: true, locale: 'zh-CN' })
  const errors = []
  page.setDefaultTimeout(6000)
  page.on('pageerror', e => errors.push(e.message))
  page.on('request', r => { if (r.url().startsWith('http')) errors.push(r.url()) })
  const lab = page.locator('.gm-lab')
  const button = name => lab.getByRole('button', { name, exact: true })
  const hit = name => button(name).click()
  const input = lab.getByRole('textbox')
  const answer = lab.locator('.gm-answer')
  const send = button('Send question')
  const checkFit = async () => {
    assert(await lab.evaluate(el => el.scrollWidth <= el.clientWidth + 1 &&
      document.documentElement.scrollWidth <= innerWidth &&
      [...el.querySelectorAll('.gm-tools,.gm-file,dialog[open]')].every(n => n.scrollWidth <= n.clientWidth+1)))
  }
  async function file() {
    const [d] = await Promise.all([page.waitForEvent('download'),hit('Save answer')])
    assert.equal(d.suggestedFilename(),'bike-share-update.txt')
    return readFileSync(await d.path(),'utf8')
  }
  async function open(ux, gallery = false) {
    const link = gallery ? '../examples/gallery/index.html#gemini' : '../dist/gemini_design' + (ux?'_ux':'') + '.html'
    await page.goto(new URL(link,import.meta.url).href)
    if (gallery) await page.locator(ux?'#after':'#before').click()
    await input.waitFor()
  }
  const draft = 'Compare April and June. <img src="x"> ' + 'Long note '.repeat(34)
  for (const width of [1280,1001,1000,390,381,320]) {
    await page.setViewportSize({width,height:width===320?620:850})
    for (const ux of [false,true]) {
      await open(ux)
      await checkFit()
      assert(await send.isDisabled())
      await input.fill(draft)
      if (width > 1000) {
        const before = await button('Collapse sidebar').boundingBox()
        await button('Collapse sidebar').press('Enter')
        const after = await button('Expand sidebar').boundingBox()
        assert.deepEqual(before,after)
        await hit('Expand sidebar')
      } else {
        await hit('Open menu')
        await lab.getByRole('dialog').waitFor()
        await page.keyboard.press('Escape')
        assert(await button('Open menu').evaluate(b => b === document.activeElement))
      }
      if (ux) {
        assert(await button('Retry chart.png').evaluate(b => b.scrollWidth <= b.clientWidth))
        await hit('Check sources')
        assert.match(await lab.innerText(),/No chart data/)
        await checkFit()
      }
      await hit('Remove chart.png')
      assert(await send.isEnabled())
      assert.equal(await input.inputValue(),draft)
      await input.dispatchEvent('keydown',{key:'Enter',isComposing:true})
      assert(await input.isVisible())
      await input.press('Enter')
      await answer.waitFor()
      assert.equal(await answer.locator('img').count(),0)
      assert.match(await answer.innerText(),/does not include ride counts/)
      assert.doesNotMatch(await answer.innerText(),/1,860|50%|chart.png/)
      await checkFit()
      if (width === 320) assert.doesNotMatch(await file(),/chart.png|50%/)
      await hit('Edit question')
      assert.equal(await input.inputValue(),draft)
    }
  }

  for (const ux of [false,true]) {
    await open(ux)
    const original = await input.inputValue()
    await hit('Preview chart.png')
    assert.match(await lab.getByRole('dialog').innerText(),/1,860/)
    await page.keyboard.press('Escape')
    await hit('Remove chart.png')
    if (ux) {
      await hit('Undo removal')
      await hit('Retry chart.png')
      await lab.getByRole('progressbar').waitFor()
      assert(await send.isDisabled())
      await hit('Remove chart.png')
      await page.waitForTimeout(2000)
      assert.equal(await button('Preview chart.png').count(),0)
      await hit('Send question')
      await hit('Add chart & revise')
    } else {
      await hit('Attach project file')
      await hit('Attach chart.png')
    }
    assert.equal(await input.inputValue(),original)
    await lab.getByRole('combobox').selectOption('Bullets')
    await lab.locator('.gm-send:enabled').waitFor()
    await hit('Send question')
    assert.equal(await answer.locator('li').count(),2)
    assert.match(await answer.innerText(),/up 620 \(50%\)/)
    assert.match(await file(),/Sources · report.pdf, chart.png/)
    await checkFit()
  }

  await page.setViewportSize({width:1320,height:840})
  await open(true,true)
  await page.click('#result')
  await input.fill('Keep this pilot update.')
  await hit('Retry chart.png')
  await hit('New chat')
  await input.fill('Separate question')
  assert(await send.isDisabled())
  await hit('Bike-share pilot')
  await lab.locator('.gm-send:enabled').waitFor()
  assert.equal(await input.inputValue(),'Keep this pilot update.')
  await hit('Remove report.pdf')
  await input.fill('   ')
  assert(await send.isDisabled())
  await input.fill('What was the growth?')
  await hit('Send question')
  assert.doesNotMatch(await answer.innerText(),/report.pdf|Central Library/)
  await hit('Project brief')
  await page.keyboard.press('Escape')
  assert.match(await answer.innerText(),/50%/)
  await hit('Separate question')
  assert.equal(await input.inputValue(),'Separate question')
  assert.deepEqual(errors,[])
  console.log(browser.version(), 'Gemini passed offline. Checked recovery, cancelled uploads, sources, downloads, rail and draft isolation.')
} finally {
  await browser.close()
}

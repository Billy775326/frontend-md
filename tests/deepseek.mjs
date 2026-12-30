import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser = await acquireBrowser()
const errors = []
try {
  const page = await browser.newPage({ offline: true, locale: 'zh-CN' })
  page.setDefaultTimeout(4500)
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('request', (req) => {
    if (req.url().startsWith('http')) errors.push(req.url())
  })
  const lab = page.locator('.ds-cloud')
  const field = lab.getByRole('textbox', { name: 'Question' })
  const button = (name) => lab.getByRole('button', { name, exact: true })
  const hit = (name) => button(name).click()
  const phase = async (expected) => assert.equal(await lab.getAttribute('data-phase'), String(expected))
  const fits = async () =>
    assert(
      await lab.evaluate(
        (el) => el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth,
      ),
    )
  const focus = async () => assert(await field.evaluate((el) => el === document.activeElement))
  const receipt = async () => {
    const pending = page.waitForEvent('download')
    await lab.getByRole('link', { name: 'Download Q&A' }).click()
    const file = await pending
    assert.equal(file.suggestedFilename(), 'ocean-question.txt')
    return readFileSync(await file.path(), 'utf8')
  }
  const draft = 'Why do tides rise?'
  const rewrite = '为什么有海浪？\nWaves near the beach <class> & sand'
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: width === 320 ? 720 : 900 })
    for (const gallery of [false, true]) {
      for (const ux of [false, true]) {
        const file = gallery
          ? 'examples/gallery/index.html#deepseek'
          : 'dist/deepseek_design' + (ux ? '_ux' : '') + '.html'
        await page.goto(new URL('../' + file, import.meta.url).href)
        if (gallery) {
          await page.click('#reset')
          await page.click(ux ? '#after' : '#before')
        }
        await lab.waitFor()
        await fits()
        await phase(0)
        // A saved copy, a working question and the samples have separate lifetimes.
        await field.fill(draft)
        if (ux) await hit('Save a draft here')
        await field.fill(rewrite)
        await field.evaluate((el) => el.setSelectionRange(4, 7))
        await hit('DeepThink')
        await hit('Search notes')
        await hit('Moon phases')
        await hit('Waves')
        await focus()
        await phase(0)
        await fits()
        assert.match(await field.inputValue(), /waves break/)
        assert(await button('Undo sample').isVisible())
        if (ux) {
          await hit('Restore draft')
          assert.equal(await field.inputValue(), draft)
          await hit('Undo restore')
          assert.match(await field.inputValue(), /waves break/)
        }
        await hit('DeepThink')
        await hit('Search notes')
        await button('Undo sample').press('Enter')
        await focus()
        assert.equal(await field.inputValue(), rewrite)
        assert.deepEqual(await field.evaluate((el) => [el.selectionStart, el.selectionEnd]), [4, 7])
        assert.equal(await button('DeepThink').getAttribute('aria-pressed'), 'true')
        assert.equal(await button('Search notes').getAttribute('aria-pressed'), 'false')
        assert.equal(await button('Undo sample').count(), 0)
        if (ux) {
          await hit('Restore draft')
          assert.equal(await field.inputValue(), draft)
          await hit('Remove saved copy')
        } else {
          await hit('DeepThink')
          await hit('Search notes')
        }
        await field.fill('   ')
        assert(await button('Send question').isDisabled())
        await field.press('Enter')
        await phase(0)
        await field.fill('为什么有潮汐？')
        await field.dispatchEvent('compositionstart')
        await field.dispatchEvent('keydown', { key: 'Enter', isComposing: true })
        await field.dispatchEvent('keydown', { key: 'Enter' })
        await field.dispatchEvent('compositionend')
        await field.dispatchEvent('keydown', { key: 'Enter', keyCode: 229 })
        await field.press('End')
        await field.press('Shift+Enter')
        assert.equal(await field.inputValue(), '为什么有潮汐？\n')
        await phase(0)
        await field.fill(draft)
        if (ux) await hit('Save a draft here')
        await field.press('Enter')
        await phase(1)
        await focus()
        await field.dispatchEvent('keydown', { key: 'Enter', repeat: true })
        await phase(1)
        await field.fill(rewrite)
        await hit('DeepThink')
        await hit('Search notes')
        if (ux) {
          await hit('Restore draft')
          assert.equal(await field.inputValue(), draft)
          assert.equal(await button('DeepThink').getAttribute('aria-pressed'), 'false')
          assert.equal(await button('Search notes').getAttribute('aria-pressed'), 'true')
          await hit('Undo restore')
          assert.equal(await button('DeepThink').getAttribute('aria-pressed'), 'true')
          assert.equal(await button('Search notes').getAttribute('aria-pressed'), 'false')
        }
        assert.equal(await field.inputValue(), rewrite)
        await hit('Research notes')
        await page.keyboard.press('Escape')
        assert.equal(await field.inputValue(), rewrite)
        await fits()
        await button('Retry').dblclick()
        await phase(2)
        assert(await field.evaluate((el) => el.readOnly))
        assert.equal(await field.inputValue(), rewrite)
        assert.equal(await lab.locator('a[download]').count(), 0)
        if (gallery) {
          await page.click(ux ? '#before' : '#after')
          await page.click(ux ? '#after' : '#before')
          await phase(2)
          assert.equal(await field.inputValue(), rewrite)
        }
        if (ux) {
          await hit('Cancel send')
          await phase(0)
          await focus()
          assert.equal(await button('Reconnect & send').count(), 0)
          assert.equal(await field.inputValue(), rewrite)
          await hit('Send question')
          await hit('Retry')
          await hit('Edit queued question')
          await phase(1)
          await focus()
          await field.fill(rewrite + ' · final')
          await hit('Retry')
          await phase(2)
        }
        await fits()
        const final = ux ? rewrite + ' · final' : rewrite
        await hit('Reconnect & send')
        await phase(3)
        assert.equal(await lab.locator('.ds-message').textContent(), final)
        assert.equal(await lab.locator('.ds-response').count(), 1)
        assert.equal(await lab.locator('class').count(), 0)
        const answer = await receipt()
        assert(answer.startsWith(final + '\n\n'))
        assert.match(answer, /steep slope/)
        assert(!answer.includes('Field note') && !answer.includes(draft))
        assert.equal(answer.split(final).length, 2)
        await fits()
        await hit('New question')
        await focus()
        assert.equal(await field.inputValue(), '')
        assert.equal(await lab.locator('.ds-previous, .ds-copy').count(), 0)
        await hit('Moon phases')
        await hit('Send question')
        await phase(3)
        assert.match(await lab.innerText(), /Field note · In our evening sketches/)
        console.log(width, file, ux ? 'UX' : 'DESIGN', 'passed')
      }
    }
  }
  // Restore and Undo occupy the same coordinates on a phone. Chromium can
  // count the second tap as a double-click even though its target changed.
  const phone = await browser.newPage({
    offline: true, isMobile: true, hasTouch: true, viewport: { width: 320, height: 640 },
  })
  phone.setDefaultTimeout(4500)
  phone.on('pageerror', (err) => errors.push(err.message))
  await phone.goto(new URL('../dist/deepseek_design_ux.html', import.meta.url).href)
  const question = phone.getByRole('textbox', { name: 'Question' })
  const action = (name) => phone.getByRole('button', { name, exact: true })
  await question.fill(draft)
  await action('Save a draft here').tap()
  await question.fill(rewrite)
  await action('Moon phases').tap()
  const sample = await question.inputValue()
  await action('Restore draft').tap()
  assert.equal(await question.inputValue(), draft)
  await action('Undo restore').tap()
  assert.equal(await question.inputValue(), sample)
  await action('Undo sample').tap()
  assert.equal(await question.inputValue(), rewrite)
  await action('Restore draft').tap()
  await action('Undo restore').dispatchEvent('click', { detail: 2 })
  assert.equal(await question.inputValue(), rewrite)
  await action('Waves').tap()
  const edited = 'When will the waves reach the harbor?'
  await question.fill(edited)
  await action('Undo sample').tap()
  assert.equal(await question.inputValue(), rewrite)
  await action('Swap back').tap()
  assert.equal(await question.inputValue(), edited)
  await action('Remove saved copy').tap()
  await action('Send question').tap()
  await action('Retry').tap()
  assert.equal(await action('Swap back').count(), 0)
  await action('Cancel send').tap()
  await action('Swap back').tap()
  assert.equal(await question.inputValue(), rewrite)
  await phone.close()
  assert.deepEqual(errors, [])
} finally {
  await releaseBrowser(browser)
}

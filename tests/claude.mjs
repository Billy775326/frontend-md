import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
const original = 'We made the crossing at the time of sunrise. We saw the last light on the pier.'
const current = 'We crossed at dawn. We saw the last light on the pier.'
const custom = 'We watched the light fade by the <pier> & ferry.'
try {
  const page = await browser.newPage({ offline: true, locale: 'zh-CN' })
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(3500)
  const writer = page.locator('.writer')
  const button = (name, scope = writer) => scope.getByRole('button', { name, exact: true })
  const edit = writer.getByRole('region', { name: 'Edit 2' })
  const field = writer.getByRole('textbox', { name: 'Your wording' })
  const active = () => page.evaluate(() => document.activeElement.dataset.intent)
  const appearance = (control) => control.evaluate((el) => {
    const style = getComputedStyle(el)
    return {
      fill: style.backgroundColor,
      ink: style.color,
      border: style.borderColor,
      decoration: style.textDecorationLine,
      cursor: style.cursor,
    }
  })
  const fits = async () => {
    assert(
      await writer.evaluate(
        (el) => el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth,
      ),
    )
  }
  const download = async () => {
    const pending = page.waitForEvent('download')
    await writer.getByRole('link', { name: 'Download draft' }).click()
    const file = await pending
    assert.equal(file.suggestedFilename(), 'letters-from-the-coast.txt')
    return readFileSync(await file.path(), 'utf8')
  }
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 760 })
    for (const gallery of [false, true]) {
      for (const ux of [false, true]) {
        const file = gallery
          ? 'examples/gallery/index.html#claude'
          : 'dist/claude_design' + (ux ? '_ux' : '') + '.html'
        await page.goto(new URL('../' + file, import.meta.url).href)
        if (gallery) await page.click('#reset')
        if (gallery) await page.click(ux ? '#after' : '#before')
        await writer.waitFor()
        await fits()
        const start = await download()
        assert(start.includes(original))
        assert.equal(start.trim().split('\n\n').length, 10)
        if (!gallery) {
          await button('Editorial brief').click()
          await page
            .getByRole('dialog')
            .getByText(/Keep “we”/)
            .waitFor()
          await page.keyboard.press('Escape')
          assert(await button('Editorial brief').evaluate((el) => el === document.activeElement))
        }
        await button('Accept revision').click()
        const accepted = start.replace(original, current)
        assert.equal(await download(), accepted)
        await button(ux ? 'Next pending edit' : 'Review suggestion 2').click()
        assert.equal(await active(), 'focus-1')
        if (ux) assert.match(await edit.innerText(), /“We” is missing/)
        await button('Rewrite', edit).click()
        assert.equal(await active(), 'field-1')
        const apply = button('Apply my wording')
        const preview = button('Try in paragraph')
        await page.mouse.move(0, 0)
        const enabled = await appearance(apply)
        assert.equal(enabled.fill, 'rgb(204, 120, 92)')
        await field.fill('   ')
        assert.equal(await field.getAttribute('aria-invalid'), 'true')
        assert.match(await edit.locator('output').innerText(), /Enter your wording/)
        for (const control of ux ? [apply, preview] : [apply]) {
          assert(await control.isDisabled())
          const disabled = await appearance(control)
          assert.equal(disabled.fill, 'rgb(230, 223, 216)')
          assert.equal(disabled.decoration, 'none')
          assert.notEqual(disabled.cursor, 'pointer')
          await control.hover()
          assert.deepEqual(await appearance(control), disabled)
        }
        await field.press('Tab')
        assert.equal(await active(), 'cancel-1')
        await page.keyboard.press('Enter')
        await button('Resume rewrite', edit).click()
        assert.equal(await field.inputValue(), '   ')
        assert(await apply.isDisabled())
        await page.mouse.move(0, 0)
        await field.fill('w'.repeat(405))
        assert(await apply.isEnabled())
        if (ux) assert(await preview.isEnabled())
        assert.deepEqual(await appearance(apply), enabled)
        assert.equal(await field.getAttribute('aria-invalid'), 'false')
        assert.equal((await field.inputValue()).length, 400)
        await fits()
        await field.fill(custom)
        await page.keyboard.press('Escape')
        assert.equal(await active(), 'write-1')
        assert.equal(await download(), accepted)
        await button('Resume rewrite', edit).click()
        assert.equal(await field.inputValue(), custom)
        const revised = 'We crossed at dawn. ' + custom
        if (ux) {
          assert.match(await edit.innerText(), /Keeps “we”/)
          await button('Try in paragraph').click()
          const reading = writer.locator('.reading-pass p')
          assert.equal(await reading.innerText(), revised)
          assert.equal(await reading.locator('pier').count(), 0)
          await fits()
          await button('Original').click()
          assert.equal(await reading.innerText(), original)
          await button('Current draft').click()
          assert.equal(await reading.innerText(), current)
          await button('With suggestions').click()
          assert.equal(await reading.innerText(), revised)
          assert.equal(await download(), accepted)
          await button('Back to rewrite').click()
          assert.equal(await active(), 'field-1')
          assert.equal(await field.inputValue(), custom)
        }
        await button('Apply my wording').click()
        assert.equal(await download(), start.replace(original, revised))
        await button('Undo decision 2').click()
        assert.equal(await active(), 'focus-1')
        assert.equal(await download(), accepted)
        assert.match(await writer.innerText(), /1 of 2 reviewed/)
        await button('Keep second original').click()
        assert.match(await writer.innerText(), /2 of 2 reviewed/)
        assert.equal(await download(), accepted)
        await fits()
        console.log(width, file, ux ? 'UX' : 'DESIGN', 'passed')
      }
    }
  }
  assert.deepEqual(errors, [])
} finally {
  await releaseBrowser(browser)
}

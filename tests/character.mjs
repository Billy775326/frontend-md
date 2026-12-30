import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  const page = await browser.newPage({ offline: true })
  page.setDefaultTimeout(3500)
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (r) => {
    if (!r.url().startsWith('file:')) errors.push(r.url())
  })
  const root = page.locator('#scene')
  const byName = (name) => root.getByRole('button', { name, exact: true })
  const click = (name) => byName(name).click()
  const draft = root.getByRole('textbox', { name: 'Message Mika' })
  const history = root.getByRole('log')
  const fit = async () =>
    assert(
      await root.evaluate(
        (n) =>
          n.clientHeight > 0 &&
          n.scrollWidth <= n.clientWidth + 1 &&
          document.documentElement.scrollWidth <= innerWidth,
      ),
      'overflow at ' + page.viewportSize().width,
    )
  const download = async (name) => {
    const [file] = await Promise.all([
      page.waitForEvent('download'),
      root.getByRole('link', { name }).click(),
    ])
    return readFileSync(await file.path(), 'utf8')
  }
  for (const standalone of [false, true]) {
    for (const width of [1280, 390, 320]) {
      await page.setViewportSize({ width, height: width === 320 ? 630 : 835 })
      for (const ux of [false, true]) {
        const path = standalone
          ? '../dist/character_design' + (ux ? '_ux' : '') + '.html'
          : '../examples/gallery/index.html#character'
        await page.goto(new URL(path, import.meta.url).href)
        if (!standalone) {
          await page.locator('#reset').click()
          await page.locator(ux ? '#after' : '#before').click()
        }
        await fit()
        await click('Local flavors')
        assert.match(await history.innerText(), /stop for tea/)
        assert(await byName('Send message').isDisabled())
        await draft.fill('I have 20 minutes')
        await draft.press('Enter')
        assert.match(await history.innerText(), /market window/)
        await draft.fill('quiet <b>seat</b>')
        await click('Send message')
        assert.match(await history.innerText(), /moss garden/)
        assert.equal(await history.locator('b').count(), 0)
        if (ux) {
          await history.locator('[data-pin="2"]').click()
          await click('Ask Mika for a tip')
          assert.match(await history.innerText(), /blue curtain/)
          await draft.fill('It might rain')
          await draft.press('Enter')
          assert.match(await history.innerText(), /covered arcade/)
        }
        await draft.fill('draft for tea')
        await draft.evaluate((node) => node.setSelectionRange(2, 6))
        const scroll = await history.evaluate((el) => el.scrollTop)
        await click('Keep conversation')
        await fit()
        if (ux) assert.match(await root.innerText(), /Local flavors · 9 messages/)
        const chat = await download('Download chat')
        assert.match(chat, /I have 20 minutes/)
        if (ux) assert.match(chat, /blue curtain[\s\S]+covered arcade/)
        assert.doesNotMatch(chat, /draft for tea|sunrise/)
        await page.keyboard.press('Escape')
        assert.equal(await draft.inputValue(), 'draft for tea')
        if (ux) {
          assert.deepEqual(
            await draft.evaluate((el) => [document.activeElement === el, el.selectionStart, el.selectionEnd]),
            [true, 2, 6],
          )
          assert(Math.abs(scroll - (await history.evaluate((el) => el.scrollTop))) <= 1, 'lost scroll')
        }
        await click('Morning walks')
        assert.equal(await draft.inputValue(), '')
        await draft.fill('morning draft')
        if (ux) {
          await click('Trip notes (1)')
          const notes = await download('Download notes')
          assert.match(notes, /moss garden/)
          assert.doesNotMatch(notes, /draft|20 minutes|blue curtain|sunrise/)
          await click('Remove')
          await click('Undo removal')
          await click('Show in chat')
          assert.equal(await history.locator('[data-pin="2"]').getAttribute('aria-pressed'), 'true')
          assert.equal(await draft.inputValue(), 'draft for tea')
          await click('Somewhere quiet?')
          assert.equal(await draft.inputValue(), 'draft for tea')
          await click('Morning walks')
          assert.equal(await draft.inputValue(), 'morning draft')
        }
        await click('Local flavors')
        assert.equal(await draft.inputValue(), 'draft for tea')
        await fit()
        await page.reload()
        assert.equal(await draft.inputValue(), '')
        assert.equal(await byName('Trip notes (1)').count(), 0)
        console.log(standalone ? 'file' : 'gallery', width, ux ? 'UX' : 'base', 'passed')
      }
    }
  }
  assert.deepEqual(errors, [])
} finally {
  await releaseBrowser(browser)
}

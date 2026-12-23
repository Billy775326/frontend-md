import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { cases, categories } from '../scripts/enterprise-data.mjs'

const browser = await chromium.launch()
const capture = process.argv.includes('--capture')
const page = await browser.newPage({ offline: true, colorScheme: 'light' })
page.setDefaultTimeout(4000)
const errors = []
page.on('pageerror', e => errors.push(e.message))
page.on('request', req => { if (!req.url().startsWith('file:')) errors.push(req.url()) })
const url = pathToFileURL('enterprise/index.html').href
const layout = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url())
const mode = async enhanced => {
  const button = page.locator(enhanced ? '#ux' : '#base')
  await button.focus()
  await page.keyboard.press('Enter')
  assert.equal(await button.getAttribute('aria-pressed'), 'true')
}
try {
  for (const width of [1240, 360]) {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ colorScheme: width === 360 ? 'dark' : 'light' })
    await page.goto(url)
    await layout()
    assert.equal(await page.locator('.grid a').count(), cases.size)
    for (const [id, item] of cases) {
      await page.selectOption('select', id)
      await page.getByRole('heading', { name: item.title[1], exact: true, level: 2 }).first().waitFor()
      for (const enhanced of [false, true]) {
        await mode(enhanced)
        await layout()
        assert.equal(await page.locator('aside').count(), enhanced ? item.sections.length : 0)
        const content = await page.locator('article').innerText()
        for (const s of item.sections) {
          assert(content.includes(s.fact[1]))
          assert.equal(content.includes(s.proposal[1]), enhanced)
          assert.equal(await page.locator(`a[href$="${s.path}#L${s.start}-L${s.end}"]`).count(), 1)
        }
        if (capture && width === 1240) {
          await page.screenshot({ path: `enterprise/${id}/design${enhanced ? '-ux' : ''}.png`, fullPage: true })
        }
      }
      const other = categories.get(item.category).find(([key]) => key !== id)
      if (other) {
        await page.locator('.bar a').first().click()
        await page.locator('article').nth(1).waitFor()
        await layout()
        assert.equal(await page.locator('article h2').last().innerText(), other[1].title[1])
      }
      await page.click('#language')
      assert((await page.locator('main').innerText()).includes(item.verify[0]))
      await layout()
      await page.click('#language')
      if (other) {
        await page.locator('.bar a').first().click()
        await page.locator('article').nth(1).waitFor({ state: 'detached' })
      }
    }
    await page.click('nav a')
    await page.locator('.grid').waitFor()
  }
  assert.deepEqual(errors, [])
  console.log(cases.size + ' enterprise studies passed in Chinese and English, desktop and mobile')
} finally {
  await browser.close()
}

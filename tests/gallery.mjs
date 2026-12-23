import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const gallery = new URL('examples/gallery/index.html', root)
const capture = process.argv.includes('--capture')
const browser = await chromium.launch()
const errors = []
const report = []
const page = await browser.newPage({ viewport: { width: 1230, height: 980 }, offline: true })
page.setDefaultTimeout(1800)
page.on('pageerror', (error) => errors.push(error.message))
const scene = page.locator('#scene')
async function checkWidth(id) {
  const fits = await page.evaluate(
    () =>
      document.documentElement.scrollWidth <= innerWidth &&
      document.querySelector('article').scrollWidth <= document.querySelector('article').clientWidth + 1,
  )
  assert(fits, id + ' overflow at ' + page.viewportSize().width)
}
async function shoot(id, name) {
  if (capture) {
    const path = fileURLToPath(new URL('docs/gallery/' + id + '-' + name + '.png', root))
    await page.mouse.move(1, 1)
    await scene.screenshot({ path })
  }
}
try {
  await page.goto(gallery.href)
  const entries = await page.evaluate(() =>
    catalog.map((item) => {
      const sample = demos.get(item.id)
      return { ...item, action: sample?.action, outcome: sample?.outcome }
    }),
  )
  assert.deepEqual(errors, [])
  {
    assert.equal(entries.length, 134)
    assert.equal(await page.evaluate(() => demos.size), entries.length)
    const groups = new URL('profiles/', root)
    const expected = readdirSync(groups, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .flatMap((d) => readdirSync(new URL(d.name + '/', groups)).map((file) => d.name + '/' + file))
      .sort()
    assert.deepEqual(entries.map((item) => item.group + '/' + item.id + '.md').sort(), expected)
  }
  await page.fill('header input', '讨论串')
  assert.equal(await page.locator('nav a').count(), 1)
  await page.locator('nav a').first().click()
  await scene.getByRole('textbox').fill('Thread A draft')
  await scene.getByText('Sprint notes', { exact: true }).click()
  assert.equal(await scene.getByRole('textbox').inputValue(), 'Prototype reviewed')
  await scene.getByText('Launch plan', { exact: true }).click()
  assert.equal(await scene.getByRole('textbox').inputValue(), 'Thread A draft')
  await page.click('#reset')
  await page.fill('header input', '')
  await page.selectOption('header select', 'automotive')
  assert.equal(await page.locator('nav a').count(), 7)
  await page.selectOption('header select', '')
  for (const width of [1230, 375]) {
    await page.setViewportSize({ width, height: 980 })
    for (const { id, action, outcome, name } of entries) {
      try {
        await page.evaluate((id) => (location.hash = id), id)
        await page.waitForFunction((name) => document.title === name + ' · frontend-md', name)
        await page.locator('#before').dispatchEvent('click')
        assert(await scene.evaluate((node) => node.inert))
        await checkWidth(id)
        const baseline = await scene.innerText()
        if (width === 1230) await shoot(id, 'before')
        await page.locator('#after').dispatchEvent('click')
        const before = await scene.innerText()
        assert(!before.includes(outcome), 'Outcome already present')
        assert.notEqual(before, baseline, 'Identical counterexample and proposed layout')
        assert(!before.includes('undefined'))
        await checkWidth(id)
        if (width === 1230) await shoot(id, 'ui')
        const control = scene.getByRole('button', { name: action, exact: true })
        if (width === 1230) await control.click()
        else await control.press('Enter')
        const after = await scene.innerText()
        assert.notEqual(after, before, 'No visible change')
        assert(after.includes(outcome), 'Missing ' + outcome)
        assert(!after.includes('undefined'))
        await checkWidth(id)
        if (width === 1230) await shoot(id, 'ux')
        await page.locator('#reset').dispatchEvent('click')
        assert.equal(await scene.innerText(), before, 'Reset failed')
        await page.locator('#result').dispatchEvent('click')
        assert.equal(await scene.innerText(), after, 'Direct result disagrees with action')
        if (width === 1230) report.push({ id, action, outcome })
      } catch (error) {
        console.log(id, width, error.message.slice(0, 180))
        errors.push(id + ' at ' + width)
      }
    }
    console.log('Checked', width)
  }
  assert.deepEqual(errors, [])
  console.log(browser.version(), report.length, 'workflows passed')
} finally {
  await browser.close()
}

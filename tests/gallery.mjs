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
  const readable = await scene.locator('.entry p').evaluateAll(entries =>
    entries.every(p => p.clientWidth >= 125 || !p.getClientRects().length))
  assert(readable, id + ' narrow reference column at ' + page.viewportSize().width)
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
  await page.click('#before')
  assert.equal(await scene.getByRole('textbox').inputValue(), 'Thread A draft')
  await page.click('#after')
  await page.click('#reset')
  await page.fill('header input', '')
  await page.selectOption('header select', 'automotive')
  assert.equal(await page.locator('nav a').count(), 7)
  await page.selectOption('header select', '')
  await page.click('#result')
  async function choose(id) {
    await page.evaluate((id) => (location.hash = id), id)
    await page.waitForSelector('#scene[data-profile="' + id + '"]')
  }
  await choose('ibm')
  const search = scene.getByRole('searchbox', { name: 'Filter rows' })
  await search.fill('unmatched')
  assert.equal(await scene.getByRole('row').count(), 1)
  await scene.getByRole('button', { name: 'Clear filter' }).click()
  await search.fill('Orion')
  await scene.getByRole('button', { name: 'Search visibility' }).click()
  assert.equal(await search.inputValue(), 'Orion')
  await page.click('#before')
  assert.equal(await search.count(), 0)
  await page.click('#after')
  assert.equal(await search.inputValue(), 'Orion')
  await choose('nike')
  const art = scene.getByRole('button', { name: /Enlarge/ }).first()
  await art.press('Enter')
  assert(await page.getByRole('dialog').isVisible())
  await page.keyboard.press('Escape')
  await page.waitForSelector('dialog', { state: 'detached' })
  assert(await art.evaluate(n => document.activeElement === n))
  await choose('character')
  await scene.locator('[data-entry="1"]').click()
  assert((await scene.innerText()).includes('stop for tea'))
  await scene.getByRole('button', {name:'Keep conversation'}).click()
  await scene.getByRole('button', {name:'Keep exploring'}).click()
  assert((await scene.innerText()).includes('stop for tea'))
  await choose('wired')
  await scene.getByRole('button', { name: 'Large text' }).click()
  assert(await scene.locator('.magnified').count())
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 1080 })
    for (const { id, action, outcome, name } of entries) {
      try {
        await page.evaluate((id) => (location.hash = id), id)
        await page.waitForFunction((name) => document.title === name + ' · frontend-md', name)
        let title
        for (const mode of ['design', 'ux']) {
          await page.locator(mode === 'design' ? '#before' : '#after').dispatchEvent('click')
          assert.equal(await scene.getAttribute('data-mode'), mode)
          assert.equal(await scene.locator('.entry').count(), 3)
          const heading = await scene.locator('h2').innerText()
          if (mode === 'design') title = heading
          else assert.equal(title, heading)
          const work = scene.locator('.work')
          const initial = await work.innerText()
          assert(!initial.includes(outcome), 'Outcome already present')
          assert(!initial.includes('undefined'))
          await checkWidth(id)
          if (width === 1280) await shoot(id, mode === 'design' ? 'design' : 'design-ux')
          const control = work.getByRole('button', { name: action, exact: true })
          if (width === 1280) await control.click()
          else await control.press('Enter')
          const after = await work.innerText()
          assert.notEqual(after, initial, 'No visible change')
          assert(after.includes(outcome), 'Missing ' + outcome)
          assert(!after.includes('undefined'))
          await checkWidth(id)
          await scene.locator('[data-view=info]').dispatchEvent('click')
          await scene.locator('[data-entry="1"]').dispatchEvent('click')
          assert.equal(await scene.locator('.reader h3').innerText(), await scene.locator('[data-entry="1"]').evaluate(b => b.lastChild.textContent))
          await page.keyboard.press('Escape')
          assert((await work.innerText()).includes(outcome), 'Lost result on return')
          if (mode === 'ux') {
            await scene.locator('[data-expand]').dispatchEvent('click')
            assert.equal(await scene.locator('.entry p').count(), 3)
            await scene.locator('[data-view=focus]').dispatchEvent('click')
            assert.equal(await scene.locator('.context').count(), 0)
            await page.keyboard.press('Escape')
            assert.equal(await scene.locator('[data-entry="1"]').getAttribute('aria-pressed'), 'true')
          }
          await page.locator('#reset').dispatchEvent('click')
          assert.equal(await work.innerText(), initial, 'Reset failed')
        }
        if (width === 1280) report.push({ id, action, outcome })
      } catch (error) {
        console.log(id, width, error.message.slice(0, 170))
        errors.push(id + ' at ' + width)
      }
    }
    console.log('Checked', width)
  }
  assert.deepEqual(errors, [])
  console.log(browser.version(), report.length, 'pages passed in both modes')
} finally {
  await browser.close()
}

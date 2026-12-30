import { includesPage, selectedIds, saveCapture } from '../scripts/page-scope.mjs'
import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import { pathToFileURL } from 'node:url'
import { cases, categories } from '../scripts/enterprise-data.mjs'

const browser = await acquireBrowser()
const capture = process.argv.includes('--capture')
const page = await browser.newPage({ offline: true, locale: 'en-US' })
page.setDefaultTimeout(4000)
const errors = []
page.on('pageerror', (e) => {
  errors.push(e.message)
  console.error(e.message)
})
page.on('request', (req) => {
  if (!req.url().startsWith('file:')) errors.push(req.url())
})
const url = pathToFileURL('enterprise/index.html').href
const layout = async () =>
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url())
const state = (id) => page.evaluate((key) => JSON.stringify(drafts.get(key)), id)
const mode = async (enhanced) => {
  const button = page.locator(enhanced ? '#ux' : '#base')
  await button.focus()
  await page.keyboard.press('Enter')
  assert.equal(await button.getAttribute('aria-pressed'), 'true')
}
const click = (selector) => page.locator(selector).click()
const choose = (key, i) => click(`[data-choice="${key}"][data-value="${i}"]`)
const fill = (key, value) => page.fill(`[data-field="${key}"]`, value)
async function exercise(id) {
  if (id === 'bi') {
    await choose('region', 1)
    assert.equal(await page.locator('tbody tr').count(), 4)
    assert(!(await page.locator('tbody').innerText()).includes('West'))
    return
  }
  if (id === 'hrm') {
    await fill('date', '2026-07-15')
    await fill('to', '2026-07-14')
    assert.equal(await page.locator('[data-field="date"]').count(), 0)
    await fill('to', '2026-07-16')
  }
  if (id === 'scan') {
    await fill('code', 'BX-70')
    await click('[data-mark="manual"]')
    assert(await page.locator('[data-toggle="attempt"]').isDisabled())
    await click('[data-mark="manual"]')
  }
  if (id === 'mes') {
    await fill('bad', '6')
    assert(await page.locator('[data-toggle="attempt"]').isDisabled())
    await fill('bad', '4')
  }
  if (id === 'make') await click('[data-mark="ack"]')
  if (id === 'crm') await choose('team', 1)
  if (id === 'sales') await choose('format', 1)
  if (id === 'qms') {
    await page.locator('[data-field="b"]').pressSequentially('10.2')
    assert.equal(await page.inputValue('[data-field="b"]'), '10.2')
  }
  if (id === 'org') await click('[data-toggle="remove"]')
  if (id === 'wms') {
    await choose('lot', 1)
    assert(await page.locator('[data-toggle="attempt"]').isDisabled())
    await fill('qty', '3')
  }
  if (id === 'admin') assert(await page.locator('[data-mark="inherited"]').isDisabled())
  if (id === 'days') await click('[data-toggle="second"]')
  await click('[data-toggle="done"]')
  assert(await page.locator('.success').isVisible(), id)
  if (id === 'qms') assert.match(await page.locator('.success').innerText(), /Recorded within range/)
  if (id === 'scan') assert.match(await page.locator('tbody').innerText(), /BX-70/)
  if (id === 'crm' || id === 'admin') assert.equal(await page.locator('tbody tr').count(), 1)
  if (id === 'stock') assert.match(await page.locator('.surface').innerText(), /Transferred/)
  await click('[data-toggle="done"]')
  assert.equal(await page.locator('.success').count(), 0)
}
try {
  for (const width of [1240, 360]) {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ colorScheme: width === 360 ? 'dark' : 'light' })
    await page.goto(url)
    assert.equal(await page.locator('html').getAttribute('lang'), 'en')
    assert.doesNotMatch(await page.locator('body').innerText(), /\p{Script=Han}/u)
    await layout()
    if (!selectedIds) {
      assert.equal(await page.locator('.grid a').count(), cases.size)
      await page.selectOption('#project', 'ERPNext')
      await page.selectOption('#role', 'Picker')
      await page.selectOption('#pattern', 'Scan station')
      await page.fill('input[type=search]', '扫码')
      assert(await page.locator('.grid a[href="#scan"]').isVisible())
      await page.fill('input[type=search]', 'XYZ!XYZ')
      assert.equal(await page.locator('.grid a').count(), 0)
      await click('.filters button')
    }
    for (const [id, item] of cases) {
      if (!includesPage(id)) continue
      await page.selectOption('#workflow', id)
      await page.waitForFunction((key) => location.hash === '#' + key && drafts.has(key), id)
      await mode(false)
      await click('.crumb button')
      const initial = await state(id)
      const checkpoint = await page.evaluate((key) => demos.get(key).checkpoint, id)
      await click(checkpoint)
      const selected = await state(id)
      assert.notEqual(selected, initial, id)
      const base = await page.locator('.surface').innerHTML()
      for (const enhanced of [false, true]) {
        await mode(enhanced)
        await layout()
        assert.equal(await state(id), selected)
        if (enhanced) assert.notEqual(await page.locator('.surface').innerHTML(), base, id)
        assert.doesNotMatch(await page.locator('body').innerText(), /\p{Script=Han}/u, id)
        assert((await page.locator('main').innerText()).includes(item.action[0]), id)
        const save = async (suffix) => {
          if (!capture || width !== 1240) return
          await page.evaluate(() => document.activeElement.blur())
          saveCapture(`enterprise/${id}/design${enhanced ? '-ux' : ''}${suffix}.png`,
            await page.screenshot({ fullPage: true }))
        }
        await save('-en')
        await page.locator('#language').press('Enter')
        assert.equal(await state(id), selected)
        assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN')
        assert((await page.locator('main').innerText()).includes(item.action[1]))
        await layout()
        await save('')
        await page.locator('#language').press('Enter')
        assert.equal(await state(id), selected)
      }
      await exercise(id)
      await click('.crumb button')
      assert.equal(await state(id), initial)
      for (const [key, peer] of categories.get(item.category)) {
        if (key === id) continue
        await click(`.bar a[href="#${id}+${key}"]`)
        await page.locator('article').nth(1).waitFor()
        await layout()
        assert.equal(await page.locator('article h2').last().innerText(), peer.title[0])
        await click('.bar a')
        await page.locator('article').nth(1).waitFor({ state: 'detached' })
      }
    }
    await click('nav a')
    await page.locator('.grid').waitFor()
    console.log('Enterprise workflows passed at ' + width)
  }
  assert.deepEqual(errors, [])
} finally {
  await releaseBrowser(browser)
}

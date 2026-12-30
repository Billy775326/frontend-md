import { includesPage, selectedIds, saveCapture } from '../scripts/page-scope.mjs'
import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const gallery = new URL('examples/gallery/index.html', root)
const capture = process.argv.includes('--capture')
const browser = await acquireBrowser()
const errors = []
const report = []
const page = await browser.newPage({ locale: 'en-US', viewport: { width: 1230, height: 980 }, offline: true })
page.setDefaultTimeout(5000)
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
  assert.doesNotMatch(await scene.innerText(), /\p{Script=Han}/u, id + ' · ' + name)
  if (capture) {
    const path = fileURLToPath(new URL('docs/gallery/' + id + '-' + name + '.png', root))
    await page.mouse.move(1, 1)
    if (id === 'midjourney') await scene.locator('.mj-frame img').evaluateAll(images => Promise.all(images.map(img => img.decode())))
    saveCapture(path, await scene.screenshot())
  }
}
try {
  await page.goto(gallery.href)
  const entries = await page.evaluate(ids =>
    catalog.filter(item => !ids || ids.includes(item.id)).map((item) => {
      const sample = demos.get(item.id)
      const { action: extra, undo, expected, why, zh: change } = interactions.get(item.id)
      return { ...item, journey: journeys.has(item.id), action: sample.action, outcome: sample.outcome, extra, undo, expected, why, change }
    }), selectedIds,
  )
  assert.deepEqual(errors, [])
  if (!selectedIds) {
    assert.equal(entries.length, 134)
    assert.equal(await page.evaluate(() => interactions.size), entries.length)
    for (const prop of ['why','change','extra']) assert.equal(new Set(entries.map(e => e[prop])).size, entries.length, prop)
    assert.equal(await page.evaluate(() => demos.size), entries.length)
    const groups = new URL('profiles/', root)
    const expected = readdirSync(groups, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .flatMap((d) => readdirSync(new URL(d.name + '/', groups)).map((file) => d.name + '/' + file))
      .sort()
    assert.deepEqual(entries.map((item) => item.group + '/' + item.id + '.md').sort(), expected)
  }
  if (includesPage('slack')) {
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
  }
  if (!selectedIds) {
    await page.selectOption('header select', 'automotive')
    assert.equal(await page.locator('nav a').count(), 7)
    await page.selectOption('header select', '')
  }
  await page.click('#result')
  async function choose(id) {
    await page.evaluate((id) => (location.hash = id), id)
    await page.waitForSelector('#scene[data-profile="' + id + '"]')
  }
  const alternate = scene.locator('[data-alternate]')
  const act = name => scene.getByRole('button', {name, exact:true}).click()
  if (includesPage('ibm')) {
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
  }
  if (includesPage('nike')) {
    await choose('nike')
    const art = scene.getByRole('button', { name: /Enlarge/ }).first()
    await art.press('Enter')
    assert(await page.getByRole('dialog').isVisible())
    await page.keyboard.press('Escape')
    await page.waitForSelector('dialog', { state: 'detached' })
    assert(await art.evaluate(n => document.activeElement === n))
  }
  if (includesPage('character')) {
    await choose('character')
    await scene.locator('[data-entry="1"]').click()
    assert((await scene.innerText()).includes('stop for tea'))
    await scene.getByRole('button', {name:'Keep conversation'}).click()
    await scene.getByRole('button', {name:'Keep exploring'}).click()
    assert((await scene.innerText()).includes('stop for tea'))
    await scene.locator('[data-alternate]').click()
    await scene.locator('[data-entry="0"]').click()
    assert(!(await scene.innerText()).includes('Mika suggests'))
    await scene.locator('[data-entry="1"]').click()
    assert((await scene.innerText()).includes('Mika suggests'))
  }
  if (includesPage('wired')) {
    await choose('wired')
    await scene.getByRole('button', { name: 'Large text' }).click()
    assert(await scene.locator('.magnified').count())
  }
  if (includesPage('cohere')) {
    await choose('cohere')
    await alternate.click()
    await act('Support tickets')
    assert((await scene.innerText()).includes('No paired score'))
    assert(!(await scene.innerText()).includes('3 percentage points'))
  }
  if (includesPage('deepseek')) {
    await choose('deepseek')
    const question = scene.getByRole('textbox')
    await question.fill('为什么有潮汐？')
    await question.dispatchEvent('keydown', {key:'Enter', isComposing:true})
    assert(!(await scene.innerText()).includes('Offline'))
    await question.press('Enter')
    await act('Retry')
    assert.equal(await question.inputValue(), '为什么有潮汐？')
  }
  if (includesPage('gemini')) {
    await choose('gemini')
    await scene.getByRole('textbox').fill('保留问题')
    await alternate.click()
    assert((await scene.innerText()).includes('report.pdf · Ready'))
    assert.equal(await scene.getByRole('textbox').inputValue(), '保留问题')
  }
  if (includesPage('midjourney')) {
    await choose('midjourney')
    await alternate.click()
    await act('Candidate B')
    assert.deepEqual(await scene.locator('.mj-plane img').evaluateAll(images => Promise.all(images.map(async img => {
      await img.decode()
      return new DOMMatrix(getComputedStyle(img.parentElement).transform).a
    }))), [1.7, 1.7])
    assert((await scene.innerText()).includes('Seed 78'))
  }
  if (includesPage('miro')) {
    await choose('miro')
    await alternate.click()
    await act('Move idea B')
    assert((await scene.innerText()).includes('B · 5 votes now in slot 1'))
    await alternate.click()
    assert((await scene.innerText()).includes('B · 4 votes now in slot 1'))
  }
  if (includesPage('slack')) {
    await choose('slack')
    await alternate.click()
    await page.click('#before')
    await scene.getByRole('textbox').fill('Revised')
    await page.click('#after')
    assert.equal(await scene.locator('[data-preview]').count(), 0)
    await alternate.click()
    assert((await scene.locator('[data-preview]').innerText()).includes('Revised'))
    await act('Sprint notes')
    assert.equal(await scene.locator('[data-preview]').count(), 0)
  }
  if (includesPage('airtable')) {
    await choose('airtable')
    await alternate.click()
    await act('Gallery')
    assert((await scene.innerText()).includes('#31 · Approved'))
    await act('Undo approval')
    await act('Grid')
    assert((await scene.innerText()).includes('#31 · In review'))
    assert((await scene.innerText()).includes('#32 · Draft'))
  }
  await page.locator('#reset').dispatchEvent('click')
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 1080 })
    for (const { id, action, outcome, name, extra, undo, expected, journey } of entries) {
      try {
        await page.evaluate((id) => (location.hash = id), id)
        await page.waitForFunction((name) => document.title === name + ' · frontend-md', name)
        let title
        for (const mode of ['design', 'ux']) {
          await page.locator(mode === 'design' ? '#before' : '#after').dispatchEvent('click')
          assert.equal(await scene.getAttribute('data-mode'), mode)
          assert.equal(await scene.locator('.entry').count(), 0)
          assert.equal(await alternate.count(), mode === 'ux' ? 1 : 0)
          const heading = await scene.evaluate(root => {
            const title = root.querySelector('h2')
            const type = getComputedStyle(title)
            const brand = getComputedStyle(root.querySelector('.brandbar, .imprint'))
            return [title.innerText, type.fontFamily, type.fontWeight, type.fontSize, type.color, brand.backgroundColor, root.dataset.format]
          })
          if (mode === 'design') title = heading
          else assert.deepEqual(title, heading, 'Visual identity changed')
          const work = scene.locator('.work')
          const initial = await work.innerText()
          assert(!initial.includes(outcome), 'Outcome already present')
          assert(!initial.includes('undefined'))
          await checkWidth(id)
          if (mode === 'ux') {
            assert.equal(await alternate.innerText(), extra)
            assert(!initial.includes(expected), 'UX result already present ' + expected)
            if (width === 1280) await alternate.click()
            else await alternate.press('Enter')
            assert((await work.innerText()).includes(expected), 'Missing UX result ' + expected)
            assert.equal(await alternate.innerText(), undo)
            assert(await alternate.evaluate(el => el === document.activeElement))
            await checkWidth(id)
            await alternate.press('Enter')
            assert.equal(await work.innerText(), initial, 'UX reversal failed')
          }
          // Begin each comparison without the previous disclosure preference.
          if (id === 'squareup' || id === 'mckinsey') {
            await page.locator('#reset').dispatchEvent('click')
            assert.equal(await work.innerText(), initial, id + ' comparison reset failed')
          }
          const control = work.getByRole('button', { name: action, exact: true })
          if (width === 1280) await control.click()
          else await control.press('Enter')
          if (width === 1280) await shoot(id, mode === 'ux' ? 'design-ux' : 'design')
          const after = await work.innerText()
          assert.notEqual(after, initial, 'No visible change')
          assert(after.includes(outcome), 'Missing ' + outcome)
          assert(!after.includes('undefined'))
          await checkWidth(id)
          if (!journey && mode === 'ux') {
            assert(await work.locator('.facts, .decision-note, .trail, .reading, .revision, .scale, .decision, .ledger, .frame-size, pre').count(), id + ' missing checkpoint')
          }
          await scene.locator('[data-view=info]').dispatchEvent('click')
          if (mode === 'ux') await scene.locator('[data-expand]').dispatchEvent('click')
          assert.equal(await scene.locator('.entry p').count(), 3)
          await checkWidth(id)
          await scene.locator('[data-entry="1"]').dispatchEvent('click')
          assert.equal(await scene.locator('.reader h3').innerText(), await scene.locator('[data-entry="1"]').evaluate(b => b.lastChild.textContent))
          await page.keyboard.press('Escape')
          assert((await work.innerText()).includes(outcome), 'Lost result on return')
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
  await releaseBrowser(browser)
}

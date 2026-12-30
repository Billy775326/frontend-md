import { includesPage, selectedIds } from '../scripts/page-scope.mjs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'

const browser = await acquireBrowser()
const errors = []
try {
  const page = await browser.newPage({ offline: true })
  page.setDefaultTimeout(5000)
  page.on('pageerror', (e) => errors.push(e.message))
  const file = process.argv.includes('--offline')
    ? '../dist/frontend-md.html'
    : '../examples/gallery/index.html'
  await page.goto(new URL(file, import.meta.url).href)
  const scene = page.locator('#scene')
  const button = (name) => scene.getByRole('button', { name, exact: true })
  const hit = (name) => button(name).press('Enter')
  const focus = async (name) =>
    assert(await button(name).evaluate((el) => el === document.activeElement), name)
  const text = async (str) => assert((await scene.innerText()).includes(str), str)
  const fits = async () =>
    assert(
      await scene.evaluate(
        (el) => el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth,
      ),
      page.url(),
    )
  if (!selectedIds) {
    await page.click('#pilots')
    assert.equal(await page.locator('nav a').count(), 5)
  }
  await page.click('#result')
  for (const width of [1280, 701, 700, 320]) {
    await page.setViewportSize({ width, height: 900 })
    async function open(id) {
      await page.evaluate((id) => (location.hash = id), id)
      await page.waitForSelector('#scene[data-profile="' + id + '"]')
      await page.locator('#reset').dispatchEvent('click')
      await page.click('#before')
      const identity = () =>
        scene.evaluate((el) => {
          const title = getComputedStyle(el.querySelector('h2'))
          const mast = getComputedStyle(el.querySelector('.imprint'))
          return [
            title.fontFamily,
            title.fontSize,
            title.color,
            mast.backgroundColor,
            el.querySelector('.imprint strong').textContent,
          ]
        })
      const base = await identity()
      await fits()
      await page.click('#after')
      assert.deepEqual(await identity(), base, id + ' visual identity')
      await fits()
    }
    if (includesPage('anthropic')) {
      await open('anthropic')
      await hit('Evidence [2]')
      await text('Your place is saved')
      await hit('Retry note')
      await text('Appendix B')
      await page.keyboard.press('Escape')
      await focus('Evidence [2]')
      await hit('Evidence [3]')
      assert(await scene.locator('.finding .citation').isVisible())
      await text('desktop only')
      await fits()
      await hit('Return to finding 03')
      await focus('Evidence [3]')

      // Changing the proposed audience must not rewrite a saved citation.
      for (const mode of ['before', 'after']) {
        await page.click('#' + mode)
        await hit('Evidence [3]')
        assert.equal(await scene.locator('.finding .citation').count(), mode === 'after' ? 1 : 0)
        await hit('Phone')
        if (mode === 'after') await text('No phone sessions')
        assert.equal(await scene.locator('.tally').count(), 0)
        await hit('Add to brief')
        await hit('Desktop')
        const saved = scene.locator('.brief-note')
        assert.match(await saved.innerText(), /no phone readers/)
        const note = await saved.getByRole('link').getAttribute('href')
        assert.match(decodeURIComponent(note), /no phone readers[\s\S]*Appendix C/)
        if (mode === 'after') assert.equal(await scene.locator('.tally i').count(), 12)
        await hit('Replace brief note')
        assert.match(await saved.innerText(), /8 of 12/)
        await page.keyboard.press('Escape')
        await focus('Evidence [3]')
        await hit('Remove note')
        await focus('Evidence [3]')
        await fits()
      }

      const readingPositions = () =>
        scene.locator('.finding').evaluateAll(rows => rows.map(row => row.offsetTop))
      const positions = await readingPositions()
      await hit('Check phone evidence')
      assert.deepEqual(await readingPositions(), positions)
      await hit('Cite limitation')
      await text('No phone sessions')
      assert.equal(await button('Phone').getAttribute('aria-pressed'), 'true')
      await hit('Add to brief')
      await hit('Desktop')
      await hit('Replace brief note')
      await hit('Undo replacement')
      assert.match(await scene.locator('.brief-note').innerText(), /no phone readers/)
      await hit('Remove note')
      await hit('Undo removal')
      assert.match(await scene.locator('.brief-note').innerText(), /no phone readers/)
      await page.keyboard.press('Escape')
      await focus('Cite finding 03')
      await fits()
    }
    if (includesPage('claude')) {
      await open('claude')
      await hit('Accept revision')
      await hit('Suggestion 2')
      await hit('Keep second original')
      await focus('Suggestion 2')
      await text('2 of 2 reviewed')
      await hit('Read revised paragraph')
      await text('We crossed at dawn. We saw the last light on the pier.')
      await hit('Show revision marks')
      await hit('Undo decision 2')
      await text('1 of 2 reviewed')
      await hit('Suggestion 1')
      await text('Revision accepted')
      await hit('Undo decision 1')
      await text('0 of 2 reviewed')
      await fits()
    }
    if (includesPage('linear.app')) {
      await open('linear.app')
      await button('Mobile search visibility').press('ArrowDown')
      await focus('Mobile support answers')
      await text('#3 · Complete')
      await hit('Mark reviewed')
      await hit('Running only')
      await text('#2 · Running')
      assert(!(await scene.innerText()).includes('Atlas'))
      assert.equal(await button('Undo review').count(), 0)
      await hit('All tasks')
      await hit('Mobile support answers')
      await hit('Undo review')
      await text('0 of 2 reviewed')
      await fits()
      await hit('Back to tasks')
      await focus('Mobile support answers')
    }
    if (includesPage('ibm')) {
      await open('ibm')
      assert.equal(await scene.locator('[role=row] button').count(), 2)
      await hit('Search visibility')
      assert.equal(await button('Rename').count(), 0)
      await hit('Close detail')
      const search = scene.getByRole('searchbox')
      await search.pressSequentially('Atlas')
      await hit('Support answers')
      await hit('Rename')
      const name = scene.getByRole('textbox', { name: 'Task name' })
      await name.fill('   ')
      await hit('Save name')
      await text('Enter a task name.')
      await name.fill('Search visibility')
      await hit('Save name')
      await text('This task name is in use.')
      await name.fill('Draft only')
      await page.click('#before')
      assert.equal(await name.inputValue(), 'Draft only')
      await page.click('#after')
      assert.equal(await name.inputValue(), 'Draft only')
      await hit('Cancel')
      await text('Support answers')
      await hit('Close detail')
      await focus('Support answers')
      assert.equal(await search.inputValue(), 'Atlas')
      await hit('Clear filter')
      await search.fill('missing batch')
      await text('No matching tasks')
      await hit('Clear filter')
      await search.fill('Support')
      await hit('Support answers')
      await hit('Rename')
      await name.fill('Customer care')
      await name.press('Enter')
      await text('Name saved · Task #3')
      await text('Customer care')
      await text('Filter cleared to show the renamed task')
      await hit('Rename')
      await name.fill('测试 ' + 'W'.repeat(72))
      await hit('Save name')
      await text('测试 ' + 'W'.repeat(72))
      await fits()
    }
    if (includesPage('apple')) {
      await open('apple')
      await hit('512 GB')
      await hit('Compare storage')
      await text('Twice the space')
      await hit('View silver finish')
      await hit('Review configuration')
      await text('512 GB selected')
      assert(await scene.getByRole('heading', { name: 'Your Studio' }).evaluate(el => {
        const bounds = el.getBoundingClientRect()
        return el === document.activeElement && bounds.top >= 0 && bounds.bottom <= innerHeight
      }))
      await fits()
      await hit('Return to gallery')
      assert.equal(await button('512 GB').getAttribute('aria-pressed'), 'true')
      await text('512 GB · Silver')
      assert(await button('View display').isVisible())
      await fits()
    }
    console.log(selectedIds ? 'Selected journeys at' : 'Five journeys at', width)
  }
  assert.deepEqual(errors, [])
} finally {
  await releaseBrowser(browser)
}

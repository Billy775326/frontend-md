import { includesPage, selectedIds } from '../scripts/page-scope.mjs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'

const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const file = process.argv.includes('--offline')
    ? '../dist/frontend-md.html'
    : '../examples/gallery/index.html'
  await page.goto(new URL(file, import.meta.url).href)
  await page.click('#result')
  for (const width of [1280, 901, 899, 320]) {
    await page.setViewportSize({ width, height: 900 })
    const result = await page.evaluate(ids => {
      const issues = []
      const seen = new Set()
      let actions = 0
      let paths = 0
      const expect = (condition, message) => {
        if (!condition) throw Error(message)
      }
      const entries = catalog.filter(item => !ids || ids.includes(item.id))
      for (const item of entries) {
        if (journeys.has(item.id)) continue
        const scenario = routes.get(item.id)
        try {
          location.hash = item.id
          openExample()
          const work = () => scene.querySelector('.work')
          const text = () => work().innerText.replace(/\s+/g, ' ')
          const buttons = () => [...work().querySelectorAll('button')]
          const sequence = scenario.steps.map(([action]) => action)
          const unique = sequence.join(' → ')
          expect(scenario.steps.length >= 3 && scenario.steps.some(([, outcome]) => outcome), 'Incomplete path')
          expect(!seen.has(unique), 'Repeated path')
          seen.add(unique)
          expect(
            sequence.includes(demos.get(item.id).action) && sequence.includes(interactions.get(item.id).action),
            'Unexercised control',
          )
          for (const [action, expected] of scenario.steps) {
            const target = buttons().filter((b) => (b.ariaLabel || b.textContent) === action)
            expect(
              target.length === 1 && target[0].getClientRects().length > 0 && !target[0].disabled,
              'Unavailable ' + action,
            )
            target[0].focus()
            target[0].click()
            actions++
            expect(!expected || text().includes(expected), 'Missing ' + expected + ' after ' + action)
            expect(
              scene.scrollWidth <= scene.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth,
              'Overflow after ' + action,
            )
            expect(!text().includes('undefined'), 'Missing content')
          }
          const end = text()
          scene.querySelector('[data-view=info]').click()
          scene.querySelector('[data-entry="2"]').click()
          scene.querySelector('.reader [data-view=main]').click()
          expect(text() === end, 'Reference navigation lost the outcome')
          find('#before').click()
          find('#after').click()
          expect(text() === end, 'Mode switch lost the outcome')
          find('#reset').click()
          expect(state.step === 0 && !state.alternate && !drafts.size, 'Reset left state')
          paths++
        } catch (error) {
          issues.push(item.id + ' ' + error.message)
        }
      }
      return { issues, paths, actions, expected: ids ? entries.filter(item => !journeys.has(item.id)).length : catalog.length - journeys.size }
    }, selectedIds)
    assert.deepEqual(result.issues, [], String(width) + ' px ' + JSON.stringify(result.issues))
    assert.equal(result.paths, result.expected)
    console.log(width, 'px', result.paths, 'routes', result.actions, 'actions')
  }
  // Exercise the native controls independently of the catalog walkthroughs.
  await page.reload()
  async function open(id, action) {
    await page.evaluate((id) => (location.hash = id), id)
    const scene = page.locator('#scene[data-profile="' + id + '"]')
    await scene.getByRole('button', { name: action, exact: true }).press('Enter')
    return scene
  }
  if (includesPage('supabase')) {
    const grid = await open('supabase', 'Reverse sort')
    await grid.getByLabel('City · draft').fill('Trondheim')
    assert.equal(await grid.locator('ins').innerText(), 'Trondheim')
    await grid.getByRole('button', { name: 'Review row #7' }).press('Enter')
    assert((await grid.innerText()).includes('Oslo → Trondheim'))
  }
  if (includesPage('framer')) {
    const frame = await open('framer', 'Set 624 px')
    await frame.getByRole('spinbutton').fill('712')
    await frame.getByRole('spinbutton').press('Enter')
    await frame.getByRole('button', { name: 'Compare to desktop' }).press('Enter')
    assert((await frame.innerText()).includes('89% of desktop · −88 px'))
    await frame.getByRole('button', { name: 'Use 800 px' }).press('Enter')
    assert((await frame.innerText()).includes('100% of desktop'))
  }
  if (includesPage('runwayml')) {
    const voice = await open('runwayml', 'Trim to selection')
    const playhead = voice.getByRole('slider', { name: 'Scrub selection' })
    await playhead.press('End')
    assert.equal(await playhead.inputValue(), '10')
    await playhead.press('ArrowLeft')
    assert.equal(await playhead.inputValue(), '9')
    await page.click('#before')
    await page.click('#after')
    assert.equal(await playhead.inputValue(), '9')
  }
  if (includesPage('kraken')) {
    const threshold = await open('kraken', 'Below')
    await threshold.getByRole('radio').last().press('Space')
    assert((await threshold.innerText()).includes('Equal · no alert'))
  }
  if (includesPage('mistral.ai')) {
    const hosting = await open('mistral.ai', 'Self-managed')
    await hosting.getByRole('checkbox').first().press('Space')
    await hosting.getByRole('button', { name: 'Hosted', exact: true }).press('Enter')
    await hosting.getByRole('button', { name: 'Self-managed', exact: true }).press('Enter')
    assert(await hosting.getByRole('checkbox').first().isChecked())
  }
  assert.deepEqual(errors, [])
} finally {
  await releaseBrowser(browser)
}

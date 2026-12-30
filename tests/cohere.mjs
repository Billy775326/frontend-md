import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  const page = await browser.newPage({ offline: true, locale: 'zh-CN' })
  page.setDefaultTimeout(4500)
  page.on('pageerror', (error) => errors.push(error.message))
  const lab = page.locator('.co-lab')
  const button = (name) => lab.getByRole('button', { name, exact: true })
  const active = () => page.evaluate(() => document.activeElement.dataset.bench)
  const click = (name) => button(name).click()
  const text = () => lab.innerText()
  const fits = async () => {
    assert(
      await lab.evaluate((root) => {
        const toggle = root.querySelector('[data-alternate]')?.getBoundingClientRect()
        const caption = root.querySelector('.co-heading p').getBoundingClientRect()
        return (
          !toggle ||
          toggle.left >= caption.right ||
          toggle.bottom <= caption.top ||
          toggle.top >= caption.bottom
        )
      }),
      'Comparison action overlaps the query count',
    )
    assert(
      await lab.evaluate(
        (root) =>
          root.scrollWidth <= root.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth,
      ),
    )
  }
  const csv = async (file) => {
    const pending = page.waitForEvent('download')
    await lab.getByRole('link', { name: 'Export CSV' }).click()
    const download = await pending
    assert.equal(download.suggestedFilename(), file + '-recall.csv')
    const rows = readFileSync(await download.path(), 'utf8')
      .trim()
      .split('\r\n')
      .map((r) => r.split(','))
    assert.equal(rows.length, 5)
    assert(rows.every((row) => row.length === rows[0].length))
    return rows.slice(1)
  }
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 820 })
    for (const gallery of [false, true]) {
      for (const ux of [false, true]) {
        const file = gallery
          ? 'examples/gallery/index.html#cohere'
          : 'dist/cohere_design' + (ux ? '_ux' : '') + '.html'
        await page.goto(new URL('../' + file, import.meta.url).href)
        if (gallery) {
          await page.click('#reset')
          await page.click(ux ? '#after' : '#before')
        }
        await lab.waitFor()
        await fits()
        if (!gallery) {
          await click('Evaluation setup')
          await page
            .getByRole('dialog')
            .getByText(/Tickets v2/)
            .waitFor()
          await page.keyboard.press('Escape')
          assert(await button('Evaluation setup').evaluate((el) => el === document.activeElement))
        }
        if (ux) {
          await click('Compare recall')
          assert.match(await text(), /Run A leads by 3 percentage points/)
          await click('Inspect account access ↓')
          assert.match(await text(), /Changing the workspace owner/)
        } else await click('Installation')
        const manual = await csv('manuals-v3')
        assert.deepEqual(manual[0].slice(0, 7), [
          'Manuals v3',
          'All topics',
          '1200',
          '1092',
          '91%',
          '1056',
          '88%',
        ])
        await button('Support tickets').press('Enter')
        assert.equal(await active(), 'set-1')
        assert.doesNotMatch(
          await text(),
          /3 percentage points|Changing the workspace owner|Offline installation guide/,
        )
        assert.match(await text(), /Run B unavailable/)
        if (ux) assert.match(await text(), /No paired score/)
        await fits()
        const missing = await csv('tickets-v2')
        assert(
          missing.every(
            (row) => row[0] === 'Tickets v2' && row[5] === '' && row[6] === '' && row.length === 7,
          ),
        )
        await click('Load Run B')
        const picker = lab.getByRole('dialog')
        const old = picker.getByRole('radio', { name: /Tickets v1/ })
        assert.equal(await old.isDisabled(), ux)
        if (!ux) {
          await old.check()
          await click('Use results')
          assert.match(await picker.getByRole('alert').innerText(), /queries differ/)
        }
        await page.keyboard.press('Escape')
        assert.equal(await active(), 'load')
        assert.deepEqual(await csv('tickets-v2'), missing)
        await click('Load Run B')
        await picker.getByRole('radio', { name: /Tickets v2/ }).check()
        await click('Use results')
        assert(await lab.locator('.co-B').evaluate((el) => el === document.activeElement))
        assert.match(await text(), /87.5%/)
        if (ux) {
          assert.match(await text(), /Run B leads by 3.6 percentage points/)
          assert.deepEqual(await lab.locator('.co-paired-summary b').allTextContents(), [
            '436',
            '34',
            '54',
            '36',
          ])
          await click('Inspect account access ↓')
        } else await click('Account access')
        assert.equal(await active(), 'topic-2')
        assert.match(await text(), /Rank 3 · Hit/)
        assert.match(await text(), /Rank 12 · Miss/)
        await fits()
        const paired = await csv('tickets-v2')
        assert.deepEqual(paired[0].slice(0, 7), [
          'Tickets v2',
          'All topics',
          '560',
          '470',
          '83.9%',
          '490',
          '87.5%',
        ])
        assert.deepEqual(paired[3].slice(1, 7), ['Account access', '140', '112', '80%', '102', '72.9%'])
        if (ux)
          assert.deepEqual(
            paired.map((row) => row[7]),
            ['20', '18', '12', '-10'],
          )
        await click('Product manuals')
        assert.match(await text(), ux ? /Changing the workspace owner/ : /Offline installation guide/)
        await click('Support tickets')
        assert.match(await text(), /Recover access with a backup code/)
        await click('Unload Run B')
        assert.doesNotMatch(await text(), /Rank 12|87.5%|3.6 percentage points|B only/)
        assert.deepEqual(await csv('tickets-v2'), missing)
        await click('Close example')
        assert.equal(await active(), 'topic-2')
        console.log(width, file, ux ? 'UX' : 'DESIGN', 'passed')
      }
    }
  }
  assert.deepEqual(errors, [])
} finally {
  await releaseBrowser(browser)
}

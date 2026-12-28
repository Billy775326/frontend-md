import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const audio = readFileSync('examples/gallery/elevenlabs-audio.js', 'utf8')
const takes = new Map(Array.from(audio.matchAll(/(rowan|june): 'data:audio\/mpeg;base64,([^']+)'/g),
  ([, name, data]) => [name, Buffer.from(data, 'base64')]))
assert.equal(takes.size, 2)
assert(!takes.get('rowan').equals(takes.get('june')))
const browser = await chromium.launch()
const errors = []
try {
  const page = await browser.newPage({ offline: true, locale: 'zh-CN' })
  page.setDefaultTimeout(7000)
  page.on('pageerror', e => errors.push(e.message))
  page.on('request', r => { if (r.url().startsWith('http')) errors.push(r.url()) })
  const desk = page.locator('.el-studio')
  const button = name => desk.getByRole('button', { name, exact: true })
  const hit = name => button(name).click()
  const player = desk.locator('audio')
  const seek = desk.getByRole('slider')
  const time = () => player.evaluate(a => a.currentTime)
  const advance = t => page.waitForFunction(t => {
    const audio = document.querySelector('.el-studio audio')
    return audio.currentTime > t && !audio.paused
  }, t)
  async function download(name) {
    const [file] = await Promise.all([
      page.waitForEvent('download'),
      desk.getByRole('link', { name: 'Download ' + name }).click(),
    ])
    const path = name.toLowerCase() + '.mp3'
    assert.equal(file.suggestedFilename(), 'station-' + path)
    assert(readFileSync(await file.path()).equals(takes.get(name.toLowerCase())))
  }

  for (const width of [1280, 601, 600, 390, 320]) {
    await page.setViewportSize({ width, height: 820 })
    for (const ux of [false, true]) {
      await page.goto(new URL('../dist/elevenlabs_design' + (ux ? '_ux' : '') + '.html', import.meta.url).href)
      assert.equal(await player.count(), 1)
      assert.equal(await player.evaluate(a => a.duration), 20)
      assert.equal(await time(), 8)
      await hit('June')
      assert.equal(await time(), 8)
      await seek.press('ArrowRight')
      assert.equal(await time(), 8.1)
      if (ux) {
        await button('Jump to final phrase').press('Enter')
        assert.equal(await time(), 16)
        await button('Return to 00:08').press('Enter')
        assert.equal(await time(), 8.1)
        await desk.locator('[data-cue="1"]').press('Enter')
        assert.equal(await time(), 4)
        await hit('Pick June')
        await hit('Rowan')
        assert.equal(await button('Picked June').getAttribute('aria-pressed'), 'true')
        assert(await desk.locator('[data-cue] span').evaluateAll(spans => spans.every(s => s.clientHeight < 24)))
      }
      await download('June')
      assert(await desk.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth))
      await hit('Back to start')
      await hit('Play')
      await advance(0.1)
      await hit('Pause')
      assert(await player.evaluate(a => a.paused))
      await hit('Voice direction')
      await page.keyboard.press('Escape')
      assert(await button('Voice direction').evaluate(b => b === document.activeElement))
    }
  }

  await hit('Jump to final phrase')
  await hit('Compare line 5')
  await advance(16.15)
  await hit('Pause')
  assert(await player.evaluate(a => a.paused))
  await hit('Play')
  await desk.getByText('2 of 2 · June · Line 5').waitFor()
  await advance(16.15)
  await desk.getByText('Both takes played · Line 5').waitFor()
  assert.equal(await time(), 16)
  assert(await player.evaluate(a => a.paused))
  await download('June')
  await hit('Picked June')
  assert.equal(await desk.getByRole('link').count(), 0)
  await hit('Pick Rowan')
  await download('Rowan')
  await hit('Compare line 5')
  await advance(16.15)
  await hit('Stop comparison')
  assert.equal(await time(), 16)

  await page.goto(new URL('../examples/gallery/index.html#elevenlabs', import.meta.url).href)
  await hit('Play')
  await advance(8.2)
  await hit('June')
  await advance(8.5)
  await player.evaluate(a => { window.previousAudio = a })
  await hit('Voice direction')
  assert(await page.evaluate(() => previousAudio.paused && !previousAudio.hasAttribute('src')))
  await page.keyboard.press('Escape')
  await hit('Pick June')
  await player.evaluate(a => { a.src = 'data:audio/mpeg;base64,AA==' })
  await desk.getByRole('alert').waitFor()
  await hit('Rowan')
  await hit('Play')
  await advance(8.6)
  await download('June')
  await page.click('#reset')
  assert.equal(await time(), 8)
  assert.deepEqual(errors, [])
  console.log(browser.version(), 'Offline audition, two passes, cue recovery, downloads and gallery cleanup passed')
} finally {
  await browser.close()
}

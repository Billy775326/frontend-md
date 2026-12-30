import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = (file) => readFileSync(new URL(file, dir), 'utf8')
const styles = read('journeys/styles.css')
const css =
  styles.slice(0, styles.indexOf('/* Research journal */')) +
  styles.slice(styles.indexOf('/* Manuscript */'), styles.indexOf('/* Operations table */'))
const helpers = read('journeys/index.js')
const events = helpers.slice(
  helpers.indexOf('function intent('),
  helpers.indexOf('// Both operations examples'),
)
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#claude', dir).href)
  await page.waitForSelector('.writer')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.journey').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button')) el.disabled = true
      const { reference, entries } = pageSpecs.get('claude')
      const brief = entries
        .map(({ title, content }) => `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`)
        .join('')
      return { html: snapshot.outerHTML, reference, brief }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Letters from the coast · Claude</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#faf9f5;color:#141413;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
dialog {width:min(92%,460px);padding:28px;border-radius:16px;border:1px solid #ded9cf;color:inherit;background:#faf9f5}
dialog::backdrop {background:#20191566}
dialog h2 {margin:0;font:30px/1.2 Georgia,serif;letter-spacing:-.04em}
dialog button {border:none;background:#24231e;color:white;border-radius:8px;padding:12px 18px;font:inherit;cursor:pointer}
${css}
</style>
<main id="scene" data-journey>${initial.html}</main>
<dialog aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.brief}
  <p>Reloading resets the essay. Download your draft before leaving.</p>
  <form method="dialog"><button autofocus>Back to draft</button></form>
</dialog>
<script>
'use strict'
const plain = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const scene = document.querySelector('#scene')
const current = { id: 'claude' }
const pageSpecs = new Map([[current.id, { reference: ${JSON.stringify(initial.reference)} }]])
const journeys = new Map()
function journey(id, example) { journeys.set(id, example) }
const state = {ux:${ux}, flow:{}, view:'main', alternate:false}
${events}
${read('journeys/claude.js')}
function draw() {
  scene.innerHTML = renderJourney(journeys.get(current.id), state)
}
scene.onclick = event => {
  const button = event.target.closest('button')
  if (!button) return
  if (button.dataset.view) return document.querySelector('dialog').showModal()
  if (button.hasAttribute('data-alternate')) {
    state.alternate = !state.alternate
    draw()
    scene.querySelector('[data-alternate]').focus()
    return
  }
  if (button.dataset.intent) runJourneyEvent('act',event,button.dataset.intent)
}
scene.oninput = scene.oncompositionend = event => runJourneyEvent('input',event)
scene.onkeydown = event => {
  if (!event.isComposing && event.keyCode !== 229) runJourneyEvent('key',event)
}
draw()
</script>
</html>
`
    writeFileSync('dist/claude_design' + (ux ? '_ux' : '') + '.html', html)
  }
} finally {
  await releaseBrowser(browser)
}

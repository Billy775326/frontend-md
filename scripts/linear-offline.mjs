import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = (file) => readFileSync(new URL(file, dir), 'utf8')
const styles = read('journeys/styles.css')
const css =
  styles.slice(0, styles.indexOf('/* Research journal */')) +
  styles.slice(styles.indexOf('/* Operations table */'), styles.indexOf('/* Product gallery */')) +
  styles.slice(styles.indexOf('@container (max-width:700px)',styles.indexOf('/* Product gallery */')))
const helpers = read('journeys/index.js')
const events = helpers.slice(
  helpers.indexOf('function intent('),
  helpers.length,
)
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#linear.app', dir).href)
  await page.waitForSelector('.triage')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.journey').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button')) el.disabled = true
      const { reference, entries } = pageSpecs.get('linear.app')
      const brief = entries
        .map(({ title, content }) => `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`)
        .join('')
      return { html: snapshot.outerHTML, reference, brief }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Monitoring tasks · Linear</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#010102;color:#f7f8f8;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
dialog {width:min(92%,460px);padding:28px;border-radius:16px;border:1px solid #34343a;color:inherit;background:#010102}
dialog::backdrop {background:#010102aa}
dialog button:hover {background:#34343a}
dialog button:focus-visible {outline:2px solid #adb3ff;outline-offset:3px}
dialog h2 {margin:0;font:26px/1.2 Arial,sans-serif;letter-spacing:-.04em}
dialog button {border:none;background:#222226;color:white;border-radius:8px;padding:12px 18px;font:inherit;cursor:pointer}
${css}
</style>
<main id="scene" data-journey>${initial.html}</main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.brief}
  <p>Reloading resets the sample runs and review decisions.</p>
  <form method="dialog"><button autofocus>Close settings</button></form>
</dialog>
<script>
'use strict'
const plain = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const scene = document.querySelector('#scene')
const current = { id: 'linear.app' }
const pageSpecs = new Map([[current.id, { reference: ${JSON.stringify(initial.reference)} }]])
const journeys = new Map()
function journey(id, example) { journeys.set(id, example) }
const state = {ux:${ux}, flow:{}, view:'main', alternate:false}
${events}
${read('journeys/linear.app.js')}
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
    writeFileSync('dist/linear.app_design' + (ux ? '_ux' : '') + '.html', html)
  }
} finally {
  await releaseBrowser(browser)
}

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = (file) => readFileSync(new URL(file, dir), 'utf8')
const styles = read('journeys/styles.css')
const css = styles.slice(0,styles.indexOf('/* Manuscript */'))
const helpers = read('journeys/index.js')
const events = helpers.slice(
  helpers.indexOf('function intent('),
  helpers.indexOf('// Both operations examples'),
)
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#anthropic', dir).href)
  await page.waitForSelector('.paper')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.journey').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button')) el.disabled = true
      const { reference, entries } = pageSpecs.get('anthropic')
      const brief = entries
        .map(({ title, content }) => `<dt>${plain(title)}</dt><dd>${plain(content)}</dd>`)
        .join('')
      return { html: snapshot.outerHTML, reference, brief }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Can readers trace a claim? · Field notes 03</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#faf9f5;color:#141413;font-family:Arial,sans-serif}
button {font:inherit;color:inherit;cursor:pointer}
main {max-width:1600px;margin:auto}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#scene :focus-visible, dialog :focus-visible {outline:2px solid currentColor;outline-offset:3px}
dialog {background:#faf9f5;color:#141413;border:1px solid #b5b3a8;padding:clamp(20px,5vw,42px);width:min(92vw,540px);max-height:90dvh}
dialog::backdrop {background:#15140970}
dialog h2 {font:normal 36px Georgia,serif;letter-spacing:-.04em;margin:0 0 24px}
dialog dl {margin:0 0 26px}
dialog dt {border-top:1px solid #dedcd1;font-size:14px;font-weight:bold;padding:15px 0 8px}
dialog dd {margin:0 0 16px;font:19px/1.45 Georgia,serif}
dialog button {padding:10px 18px;border:0;border-radius:24px;color:#faf9f5;background:#141413;font-size:14px}
@container(max-width:700px){ #scene .paper .imprint span{display:none} #scene .paper .imprint{gap:6px} #scene .paper .finding{grid-template-columns:12% minmax(0,1fr)} }
${css}
</style>
<main id="scene" data-journey data-profile="anthropic" aria-label="Reading study">${initial.html}</main>
<dialog aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  <dl>${initial.brief}</dl>
  <form method="dialog"><button autofocus>Return to article</button></form>
</dialog>
<script>
'use strict'
const plain = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const scene = document.querySelector('#scene')
const current = { id: 'anthropic' }
const pageSpecs = new Map([[current.id, { reference: ${JSON.stringify(initial.reference)} }]])
const journeys = new Map()
function journey(id, example) { journeys.set(id, example) }
const state = {ux:${ux}, flow:{}, view:'main', alternate:false}
${events}
${read('journeys/anthropic.js')}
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
scene.onkeydown = event => {
  if (!event.isComposing && event.keyCode !== 229) runJourneyEvent('key',event)
}
draw()
</script>
</html>
`
    writeFileSync('dist/anthropic_design' + (ux ? '_ux' : '') + '.html', html)
  }
} finally {
  await releaseBrowser(browser)
}

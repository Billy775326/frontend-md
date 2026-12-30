import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#gemini', dir).href)
  await page.waitForSelector('.gm-lab')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.gm-lab').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button,textarea')) el.disabled = true
      const { reference, entries } = pageSpecs.get('gemini')
      const notes = entries.map(({ title, content }) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      const { action, undo } = interactions.get('gemini')
      return { html: snapshot.outerHTML, question: pilotQuestion(), reference, notes, action, undo }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Bike-share pilot · Gemini</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#faf9f9;color:#1f1f1f;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,440px);padding:26px;border-radius:28px;border:none;color:inherit}
#brief::backdrop {background:#20212442}
#brief h2 {font:400 26px/1.3 Arial,sans-serif;margin:0}
#brief button {padding:12px 18px;border-radius:30px;border:0;background:#9dd2ff;color:black;font:inherit;cursor:pointer}
${read('gemini.css')}
</style>
<main id="scene">${initial.html}</main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Back to chat</button></form>
</dialog>
<script>
'use strict'
const plain = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function pilotQuestion() { return ${JSON.stringify(initial.question)} }
${read('gemini.js')}
const state = { ux: ${ux}, flow: {}, alternate: false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  const label = state.alternate ? ${JSON.stringify(initial.undo)} : ${JSON.stringify(initial.action)}
  const control = state.ux ? '<button type="button" data-alternate>' + label + '</button>' : ''
  scene.innerHTML = pilotPage(state, control)
  dispose = bindPilot(scene, state, draw)
  scene.querySelector('[data-view]').onclick = () => document.querySelector('#brief').showModal()
}
draw()
</script>
</html>`
    writeFileSync('dist/gemini_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

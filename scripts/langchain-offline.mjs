import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#langchain', dir).href)
  await page.waitForSelector('.lc-trace')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.lc-trace').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button')) el.disabled = true
      const { reference, entries } = pageSpecs.get('langchain')
      const notes = entries.map(({ title, content }) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      return { html: snapshot.outerHTML, reference, notes, labels:railControls(), trace:railTrace }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Travel planner · LangChain</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#030710;color:#cce9ff;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,440px);padding:26px;background:#0d1322;border-radius:18px;border:1px solid #2f4b68;color:#cce9ff}
#brief::backdrop {background:#20212442}
#brief h2 {font:300 26px/1.3 Arial,sans-serif;margin:0}
#brief button {padding:12px 18px;border-radius:7px;border:0;background:#e5f4ff;color:#030710;font:14px monospace;cursor:pointer}
${read('langchain.css')}
</style>
<main id="scene">${initial.html}</main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Back to trace</button></form>
</dialog>
<script>
'use strict'
const railTrace = ${JSON.stringify(initial.trace)}
${read('langchain.js')}
const state = { step: 0, ux: ${ux}, flow: {}, alternate: false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  scene.innerHTML = railPage(state, ${JSON.stringify(initial.labels)})
  dispose = bindRail(scene, state, draw)
  scene.querySelector('[data-view]').onclick = () => document.querySelector('#brief').showModal()
}
draw()
</script>
</html>`
    writeFileSync('dist/langchain_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

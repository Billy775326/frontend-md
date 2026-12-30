import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#huggingface', dir).href)
  await page.waitForSelector('.hf-hub')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.hf-hub').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button,input')) el.disabled = true
      const { reference, entries } = pageSpecs.get('huggingface')
      const notes = entries.map(({ title, content }) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      const { action, undo } = interactions.get('huggingface')
      return { html: snapshot.outerHTML, reference, notes, action, undo }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Atlas model explorer · Hugging Face</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#fff;color:#101828;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,440px);padding:26px;border-radius:14px;border:none;color:inherit}
#brief::backdrop {background:#20212442}
#brief h2 {font:600 22px/1.3 Arial,sans-serif;margin:0}
#brief button {padding:12px 18px;border-radius:8px;border:0;background:#101828;color:white;font:inherit;cursor:pointer}
${read('huggingface.css')}
</style>
<main id="scene">${initial.html}</main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Back to model</button></form>
</dialog>
<script>
'use strict'
${read('huggingface.js')}
const state = { step: 0, ux: ${ux}, flow: {}, alternate: false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  scene.innerHTML = atlasPage(state, ${JSON.stringify({action:initial.action,undo:initial.undo})})
  dispose = bindHub(scene, state, draw)
  scene.querySelector('[data-view]').onclick = () => document.querySelector('#brief').showModal()
}
draw()
</script>
</html>`
    writeFileSync('dist/huggingface_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#jobright', dir).href)
  await page.waitForSelector('.jr-board')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.jr-board').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button')) el.disabled = true
      const { reference, entries } = pageSpecs.get('jobright')
      const notes = entries.map(({ title, content }) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      const { action, undo } = interactions.get('jobright')
      return { html: snapshot.outerHTML, reference, notes, action, undo }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Design roles in Portland · Jobright</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#fff;color:#000;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,440px);padding:26px;border-radius:28px;border:none;color:inherit}
#brief::backdrop {background:#20212442}
#brief h2 {font:600 22px/1.3 Arial,sans-serif;margin:0}
#brief button {padding:12px 18px;border-radius:40px;border:0;background:#000;color:white;font:inherit;cursor:pointer}
${read('jobright.css')}
</style>
<main id="scene">${initial.html}</main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Back to matches</button></form>
</dialog>
<script>
'use strict'
${read('jobright.js')}
const state = { step: 0, ux: ${ux}, flow: {}, alternate: false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  scene.innerHTML = portlandPage(state, ${JSON.stringify({action:initial.action,undo:initial.undo})})
  dispose = bindPortland(scene, state, draw)
  scene.querySelector('[data-view]').onclick = () => document.querySelector('#brief').showModal()
}
draw()
</script>
</html>`
    writeFileSync('dist/jobright_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#nuxt', dir).href)
  await page.waitForSelector('.nx-catalog')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const { reference, entries } = pageSpecs.get('nuxt')
      const notes = entries.map(({ title, content }) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      return { reference, notes, labels:{action:interactions.get('nuxt').action,undo:interactions.get('nuxt').undo} }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Module library · Nuxt</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#0a0a0a;color:#e5e5e5;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,440px);padding:26px;background:#0a0a0a;border-radius:16px;border:1px solid #404040;color:#e5e5e5}
#brief::backdrop {background:#20212442}
#brief h2 {font:600 26px/1.3 Arial,sans-serif;margin:0}
#brief button {padding:12px 18px;border-radius:6px;border:0;background:#00dc82;color:#171717;font:14px Arial;cursor:pointer}
${read('nuxt.css')}
</style>
<main id="scene"></main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Back to modules</button></form>
</dialog>
<script>
'use strict'
${read('nuxt.js')}
const state = { step: 0, ux: ${ux}, flow: {}, alternate: false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  scene.innerHTML = moduleLibrary(state, ${JSON.stringify(initial.labels)})
  dispose = bindModuleLibrary(scene, state, draw)
  scene.querySelector('[data-view]').onclick = () => document.querySelector('#brief').showModal()
}
draw()
</script>
</html>`
    writeFileSync('dist/nuxt_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

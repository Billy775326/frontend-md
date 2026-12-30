import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#together.ai', dir).href)
  await page.waitForSelector('.tg-plan')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const { reference, entries } = pageSpecs.get('together.ai')
      const notes = entries.map(({ title, content }) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      return { reference, notes, labels:{action:interactions.get('together.ai').action,undo:interactions.get('together.ai').undo} }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Capacity planner · Together AI</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#fff;color:#010120;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,440px);padding:26px;background:#fff;border-radius:4px;border:1px solid #eee;color:#010120}
#brief::backdrop {background:#20212442}
#brief h2 {font:600 26px/1.3 Arial,sans-serif;margin:0}
#brief button {padding:12px 18px;border-radius:4px;border:0;background:#010120;color:#fff;font:14px Arial;cursor:pointer}
${read('together.ai.css')}
</style>
<main id="scene"></main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Return to planner</button></form>
</dialog>
<script>
'use strict'
${read('together.ai.js')}
const state = { step: 0, ux: ${ux}, flow: {}, alternate: false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  scene.innerHTML = capacityPage(state, ${JSON.stringify(initial.labels)})
  dispose = bindCapacity(scene, state, draw)
  scene.querySelector('[data-view]').onclick = () => document.querySelector('#brief').showModal()
}
draw()
</script>
</html>`
    writeFileSync('dist/together.ai_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

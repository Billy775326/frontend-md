import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = (file) => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#cohere', dir).href)
  await page.waitForSelector('.co-lab')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.co-lab').cloneNode(true)
      for (const button of snapshot.querySelectorAll('button')) button.disabled = true
      const { action, undo, render } = interactions.get('cohere')
      const { reference, entries } = pageSpecs.get('cohere')
      const setup = entries
        .map(({ title, content }) => `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`)
        .join('')
      return { html: snapshot.outerHTML, action, undo, render: render.toString(), reference, setup }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Retrieval benchmarks · Cohere</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:white;color:#17171c}
#scene {container-type:inline-size;max-width:1680px;margin:auto}
.co-setup h2 {margin:0;font:28px/1.2 Arial,sans-serif;letter-spacing:-.03em}
.co-setup button {border:0;background:#17171c;color:white;padding:12px 20px;border-radius:32px;font:inherit;cursor:pointer}
${read('cohere.css')}
</style>
<main id="scene">${initial.html}</main>
<dialog class="co-setup" aria-labelledby="setup-title">
  <h2 id="setup-title">${initial.reference}</h2>
  ${initial.setup}
  <form method="dialog"><button autofocus>Back to results</button></form>
</dialog>
<script>
'use strict'
${read('cohere.js')}
const scene=document.querySelector('#scene')
const state={step:0,ux:${ux},flow:{},alternate:false}
const render=${initial.render}
function draw() {
  const control='<button type="button" data-alternate>'+(state.alternate?${JSON.stringify(initial.undo)}:${JSON.stringify(initial.action)})+'</button>'
  scene.innerHTML=state.ux?render(state.step,state.alternate,control):retrievalPage(state)
  bindRetrieval(scene,state,draw)
}
scene.onclick=e=>{
  if(e.target.closest('[data-view]')) document.querySelector('.co-setup').showModal()
  if(e.target.closest('[data-alternate]')) {
    state.alternate=!state.alternate
    draw()
    scene.querySelector('[data-alternate]').focus()
  }
}
draw()
</script>
</html>
`
    writeFileSync('dist/cohere_design' + (ux ? '_ux' : '') + '.html', html)
  }
} finally {
  await releaseBrowser(browser)
}

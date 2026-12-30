import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = (file) => readFileSync(new URL(file, dir), 'utf8')
const sky = readFileSync(new URL('deepseek-sky.webp', dir)).toString('base64')
const css = read('deepseek.css').replace(
  'url("deepseek-sky.webp")',
  'url("data:image/webp;base64,' + sky + '")',
)
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#deepseek', dir).href)
  await page.waitForSelector('.ds-cloud')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.ds-cloud').cloneNode(true)
      for (const el of snapshot.querySelectorAll('textarea,button')) el.disabled = true
      const { action, undo } = interactions.get('deepseek')
      const { reference, entries } = pageSpecs.get('deepseek')
      const notes = entries
        .map(({ title, content }) => `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`)
        .join('')
      return { html: snapshot.outerHTML, reference, notes, action, undo }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Into the Unknown · DeepSeek</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#ebf2f9;color:#152443;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
dialog {width:min(92%,450px);padding:28px;border-radius:24px;border:1px solid #fff;background:#f3f8ff;color:inherit}
dialog::backdrop {background:#15244355}
dialog h2 {font:400 28px/1.25 Arial,sans-serif;margin:0}
dialog button {padding:11px 16px;border:1px solid #bac5d6;border-radius:32px;color:inherit;font:inherit;background:white;cursor:pointer}
${css}
</style>
<main id="scene">${initial.html}</main>
<dialog aria-labelledby="ds-notes">
  <h2 id="ds-notes">${initial.reference}</h2>
  ${initial.notes}
  <p>DeepThink adds a second explanation. Search notes includes a local observation. Reloading clears this session.</p>
  <form method="dialog"><button autofocus>Back to chat</button></form>
</dialog>
<script>
'use strict'
const plain=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
${read('deepseek.js')}
const state={ux:${ux},step:0,flow:{},alternate:false}
const scene=document.querySelector('#scene')
function draw(){
  const control=state.ux?'<button type="button" data-alternate>'+(state.alternate?${JSON.stringify(initial.undo)}:${JSON.stringify(initial.action)})+'</button>':''
  scene.innerHTML=oceanPage(state,control)
  bindOcean(scene,state,draw)
  scene.querySelector('[data-view]').onclick=()=>document.querySelector('dialog').showModal()
}
draw()
</script>
</html>
`
    writeFileSync('dist/deepseek_design' + (ux ? '_ux' : '') + '.html', html)
  }
} finally {
  await releaseBrowser(browser)
}

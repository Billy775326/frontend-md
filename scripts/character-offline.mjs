import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = (file) => readFileSync(new URL(file, dir), 'utf8')
const css = read('character.css').replace(
  'url("mika.webp")',
  'url("data:image/webp;base64,' + readFileSync(new URL('mika.webp', dir)).toString('base64') + '")',
)
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#character', dir).href)
  await page.waitForSelector('.ky-card')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.kyoto').cloneNode(true)
      for (const el of snapshot.querySelectorAll('button,input')) el.disabled = true
      const { action, undo } = interactions.get('character')
      return { html: snapshot.outerHTML, action, undo }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A walk through Kyoto · Mika</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#f4f4f5;color:#202024;font:15px/1.45 Arial,sans-serif}
#scene {container-type:inline-size;max-width:1680px;margin:auto;overflow-wrap:anywhere}
dialog {width:min(92%,420px);padding:28px;border-radius:24px;border:none;color:inherit}
dialog::backdrop {background:#15151966}
dialog h2 {margin:0;letter-spacing:-.04em}
dialog button {border:0;background:#202024;color:white;border-radius:40px;padding:12px 18px;font:inherit;cursor:pointer}
${css}
</style>
<main id="scene">${initial.html}</main>
<dialog aria-labelledby="guide-title">
  <h2 id="guide-title">About Mika</h2>
  <p>Mika is a fictional Kyoto guide. Ask about tea, a quiet walk, a rainy day or a 20-minute stop. Replies are scripted on this device.</p>
  <p>Reloading clears chats and notes. Download a copy before you leave.</p>
  <form method="dialog"><button autofocus>Back to chat</button></form>
</dialog>
<script>
'use strict'
const plain = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
${read('character.js')}
const scene = document.querySelector('#scene')
const state = {ux:${ux}, flow:{}, topic:0, step:0, tips:new Set(), alternate:false}
function draw(){
  const control=state.ux?'<button type="button" data-alternate>'+(state.alternate?${JSON.stringify(initial.undo)}:${JSON.stringify(initial.action)})+'</button>':''
  scene.innerHTML=travelPage(state,control)
  bindKyoto(scene,state,draw)
  scene.querySelector('[data-view="info"]').onclick=()=>document.querySelector('dialog').showModal()
}
draw()
</script>
</html>
`
    writeFileSync('dist/character_design' + (ux ? '_ux' : '') + '.html', html)
  }
} finally {
  await releaseBrowser(browser)
}

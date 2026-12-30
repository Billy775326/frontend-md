import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#elevenlabs', dir).href)
  await page.waitForSelector('.el-studio')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const snapshot = scene.querySelector('.el-studio').cloneNode(true)
      snapshot.querySelector('audio').removeAttribute('src')
      snapshot.querySelector('a').removeAttribute('href')
      for (const el of snapshot.querySelectorAll('button,input')) el.disabled = true
      const { reference, entries } = pageSpecs.get('elevenlabs')
      const notes = entries.map(({title,content}) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      return { html: snapshot.outerHTML, reference, notes, script: stationLines(),
        action: interactions.get('elevenlabs').action }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>One script, two voices · ElevenLabs</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#f5f5f5;color:#292524;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
dialog {width:min(92%,440px);padding:28px;border-radius:18px;border:1px solid #dedbd9;color:inherit}
dialog::backdrop {background:#29252455}
dialog h2 {font:400 28px/1.2 Arial,sans-serif;margin:0}
dialog button {border:0;border-radius:30px;background:#292524;color:white;cursor:pointer;padding:12px 20px;font:inherit}
${read('elevenlabs.css')}
</style>
<main id="scene">${initial.html}</main>
<dialog aria-labelledby="direction">
  <h2 id="direction">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Back to studio</button></form>
</dialog>
<script>
'use strict'
function stationLines() { return ${JSON.stringify(initial.script)} }
${read('elevenlabs-audio.js')}
${read('elevenlabs.js')}
const scene = document.querySelector('#scene')
const state = { ux: ${ux}, step: 0, flow: {}, alternate: false }
scene.innerHTML = auditionPage(state, state.ux ? '<button data-alternate>${initial.action}</button>' : '')
bindAudition(scene, state)
scene.querySelector('[data-view]').onclick = () => {
  scene.querySelector('[aria-label="Pause"]')?.click()
  document.querySelector('dialog').showModal()
}
</script>
</html>`
    writeFileSync('dist/elevenlabs_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

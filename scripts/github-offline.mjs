import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('index.html#github', dir).href)
  await page.waitForSelector('.gi-thread')
  mkdirSync('dist', { recursive: true })
  for (const ux of [false, true]) {
    await page.click(ux ? '#after' : '#before')
    const initial = await page.evaluate(() => {
      const { reference, entries } = pageSpecs.get('github')
      const notes = entries.map(({ title, content }) =>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      return { reference, notes, labels:{action:interactions.get('github').action,undo:interactions.get('github').undo} }
    })
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>Issue #62 · GitHub</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#fff;color:#1f2328;font:16px/1.5 Arial,sans-serif}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,440px);padding:26px;background:white;border-radius:12px;border:1px solid #dcdee0;color:#1f2328}
#brief::backdrop {background:#20212442}
#brief h2 {font:600 26px/1.3 Arial,sans-serif;margin:0}
#brief button {padding:12px 18px;border-radius:8px;border:0;background:#1f2328;color:white;font:14px Arial;cursor:pointer}
${read('github.css')}
@media(prefers-color-scheme:dark) {
  body,#brief {color:#f0f6fc;background:black}
  #brief button {background:#f0f6fc;color:#1f2328}
}
</style>
<main id="scene"></main>
<dialog id="brief" aria-labelledby="brief-title">
  <h2 id="brief-title">${initial.reference}</h2>
  ${initial.notes}
  <form method="dialog"><button autofocus>Back to issue</button></form>
</dialog>
<script>
'use strict'
${read('github.js')}
const state = { step: 0, ux: ${ux}, flow: {}, alternate: false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  scene.innerHTML = issueThread(state, ${JSON.stringify(initial.labels)})
  dispose = bindIssue(scene, state, draw)
  scene.querySelector('[data-view]').onclick = () => document.querySelector('#brief').showModal()
}
// The shared gallery reserves the hash for template selection.
function openReference() {
  state.alternate = state.ux && location.hash === '#comment-18'
  state.flow.missing = state.ux && location.hash === '#comment-19'
  draw()
  if (state.ux) {
    const target = state.flow.missing ? '[data-dismiss]' : '[data-alternate]'
    if (location.hash || document.readyState === 'complete') scene.querySelector(target).focus()
  }
}
if (state.ux) {
  state.onLink = id => {
    const next = id ? '#comment-'+id : ''
    if (location.hash !== next) history.pushState(null,'',location.href.split('#')[0]+next)
  }
  addEventListener('hashchange',openReference)
}
openReference()
</script>
</html>`
    writeFileSync('dist/github_design' + (ux ? '_ux' : '') + '.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

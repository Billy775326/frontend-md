import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

const dir = new URL('../examples/gallery/', import.meta.url)
const read = file=>readFileSync(new URL(file,dir),'utf8')
const styles = read('journeys/styles.css')
const helpers = read('journeys/index.js')
const browser = await acquireBrowser()
try {
  const page = await browser.newPage({offline:true})
  await page.goto(new URL('index.html#ibm',dir).href)
  const {reference,notes} = await page.evaluate(()=>{
    const {reference,entries} = pageSpecs.get('ibm')
    const notes = entries.map(({title,content})=>
      `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
    return {reference:plain(reference),notes}
  })
  mkdirSync('dist',{recursive:true})
  for (const ux of [false,true]) {
    const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Monitoring tasks · IBM</title>
<style>
* {box-sizing:border-box}
body {margin:0;background:#fff}
#scene {container-type:inline-size;overflow-wrap:anywhere}
${styles.slice(0,styles.indexOf('/* Research journal */'))}
${styles.slice(styles.indexOf('/* Operations table */'),styles.indexOf('/* Plan review */'))}
${styles.slice(styles.indexOf('@container (max-width:700px)',styles.indexOf('/* Product gallery */')))}
${read('ibm.css')}
</style>
<body class="full">
<main id="scene" data-journey data-mode="${ux?'ux':'design'}"></main>
<dialog id="brief" class="ibm-notes" aria-labelledby="brief-title">
  <h2 id="brief-title">${reference}</h2>
  ${notes}
  <form method="dialog"><button autofocus>Back to monitoring</button></form>
</dialog>
<script>
'use strict'
const scene = document.querySelector('#scene')
const current = {id:'ibm'}
const state = {ux:${ux},flow:{},view:'main',alternate:false}
const pageSpecs = new Map([['ibm',{reference:${JSON.stringify(reference)}}]])
const journeys = new Map()
function journey(id,example) { journeys.set(id,example) }
const plain = text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
${helpers.slice(helpers.indexOf('function intent('))}
${read('journeys/ibm.js')}
function draw() { scene.innerHTML = renderJourney(journeys.get('ibm'),state) }
scene.oncompositionend = scene.oninput = event=>runJourneyEvent('input',event)
scene.onkeydown = event=>{
  if (!event.isComposing && event.keyCode!==229) runJourneyEvent('key',event)
}
scene.onclick = event=>{
  const button = event.target.closest('button')
  if (!button) return
  if (button.dataset.view) return document.querySelector('#brief').showModal()
  if (button.hasAttribute('data-alternate')) {
    state.alternate = !state.alternate
    draw()
    return scene.querySelector('[data-alternate]').focus()
  }
  if (button.dataset.intent) runJourneyEvent('act',event,button.dataset.intent)
}
draw()
</script>
</html>`
    writeFileSync('dist/ibm_design'+(ux?'_ux':'')+'.html',html)
  }
} finally {
  await releaseBrowser(browser)
}

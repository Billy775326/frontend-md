import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
async function trial(width,ux) {
  const mobile = width < 600
  const page = await browser.newPage({offline:true,hasTouch:mobile,locale:'zh-CN',viewport:{width,height:800}})
  page.setDefaultTimeout(8000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
  const get = selector=>page.locator(selector)
  const act = s=>mobile?get(s).tap():get(s).click()
  const focus = s=>get(s).evaluate(n=>document.activeElement===n)
  const fits = async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.xa-sample,.xa-release,.xa-diff,#xa-verdict,dialog[open]')]
       .every(n=>n.scrollWidth<=n.clientWidth+1)))
  const old = '[data-version="0"]'
  const next = '[data-version="1"]'
  const trial = '[data-alternate]'
  const input = get('#xa-input')
  const box = '.xa-adapter input'
  const restore = '[data-restore]'
  const verdict = ()=>get('#xa-verdict').innerText()
  async function verify(index) {
    const current = index?next:old
    assert.equal(await get(current).getAttribute('aria-pressed'),'true')
    assert.equal(await get('.xa-versions [tabindex="0"]').count(),1)
    assert.equal(await get(current).getAttribute('tabindex'),'0')
    assert.equal(await get('.xa-copy .xa-overline').innerText(),index?'March 18 · Stable · v2.1':'January 12 · Stable · v2.0')
    assert.equal(await get('h3').innerText(),index?'Structured replies':'Text replies')
    await fits()
  }
  async function download(index) {
    const pending=page.waitForEvent('download')
    await act('[download]')
    const file=await pending
    assert.equal(file.suggestedFilename(),'reply-v2.'+index+'.json')
    assert.deepEqual(JSON.parse(readFileSync(await file.path(),'utf8')),index?{result:{text:'hello'}}:'hello')
  }
  await page.goto(new URL('../dist/x.ai_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await verify(0)
  await download(0)
  await act('[data-view]')
  assert.match(await get('dialog').innerText(),/same parser/)
  await fits()
  await page.keyboard.press('Escape')
  assert(await focus('[data-view]'))
  await act(next)
  await verify(1)
  await download(1)
  assert.deepEqual(JSON.parse(await get('pre').innerText()),{result:{text:'hello'}})
  await get(next).press('ArrowRight')
  assert(await focus(old))
  await get(old).press('End')
  assert(await focus(next))
  await get(next).press('Home')
  assert(await focus(old))
  await get(old).press('ArrowLeft')
  assert(await focus(next))
  await act(old)
  assert.equal(await get(trial).count(),Number(ux))
  if (ux) {
    await act(trial)
    assert(await focus(trial))
    assert.equal(await get('pre').count(),0)
    assert.match(await verdict(),/String accepted/)
    assert(await get(restore).isDisabled())
    await input.fill('"Original draft"')
    await act(next)
    await verify(1)
    assert.match(await verdict(),/Received object/)
    assert.match(await get('.xa-diff').innerText(),/result.text/)
    await act(box)
    assert.match(await verdict(),/Read result.text[\s\S]*hello/)
    await act(old)
    assert.equal(await input.inputValue(),'"Original draft"')
    assert(await get(box).isChecked())
    assert.match(await verdict(),/String accepted/)
    await act(next)
    for (const [value,reason] of [
      ['','Enter a JSON response'],['{','Invalid JSON'],['null','Received null'],['7','Received number'],
      ['[]','Received array'],['false','Received boolean'],['{}','Received object'],
      ['{"result":{"text":false}}','Expected a string'],['{"result":{"text":""}}','Read result.text'],
    ]) {
      await input.fill(value)
      assert((await verdict()).includes(reason))
      assert.equal(await input.inputValue(),value)
      assert.equal(await input.getAttribute('aria-invalid'),String(value==='' || value==='{'))
    }
    const sample = JSON.stringify({result:{text:'<b>Sample</b> ' + 'x'.repeat(600)}})
    await input.fill(sample)
    assert.equal(await get('#xa-verdict b').count(),0)
    assert((await verdict()).includes('<b>Sample</b>'))
    for(const size of [768,767,481,480,320,width]) {
      await page.setViewportSize({width:size,height:540})
      await verify(1)
      assert.equal(await input.inputValue(),sample)
    }
    await download(1)
    await input.fill('{')
    await input.press('Escape')
    assert(await focus(trial))
    assert.equal(await input.count(),0)
    await get(trial).press('Space')
    assert.equal(await input.inputValue(),'{')
    assert.match(await verdict(),/Invalid JSON/)
    await act('[data-view]')
    await act('dialog button')
    assert(await focus('[data-view]'))
    assert.equal(await input.inputValue(),'{')
    await act(restore)
    assert(await focus('#xa-input'))
    assert(await get(restore).isDisabled())
    assert.match(await verdict(),/Read result.text/)
    await get(box).press('Space')
    assert.match(await verdict(),/Received object/)
    await act(old)
    assert.equal(await input.inputValue(),'"Original draft"')
    await act(restore)
    await act(trial)
    assert.equal(await get('pre').innerText(),'"hello"')
  } else {
    await act('[data-view]')
    await act('dialog button')
    assert(await focus('[data-view]'))
  }
  await page.close()
  console.log('xAI',width,ux?'UX':'DESIGN','passed')
}

async function gallery(width) {
  const page = await browser.newPage({offline:true,viewport:{width,height:810}})
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(new URL('../examples/gallery/index.html#x.ai',import.meta.url).href)
  await page.click('[data-alternate]')
  await page.click('[data-version="1"]')
  await page.fill('#xa-input','{"result":{"text":"trial"}}')
  await page.click('.xa-adapter input')
  await page.click('[data-view=info]')
  await page.click('[data-expand]')
  await page.click('[data-entry="2"]')
  await page.keyboard.press('Escape')
  await page.click('#before')
  assert.equal(await page.locator('#xa-input').count(),0)
  assert.match(await page.locator('.xa-release pre').innerText(),/hello/)
  await page.click('#after')
  assert.match(await page.locator('#xa-verdict').innerText(),/trial/)
  await page.click('#reset')
  assert.equal(await page.locator('#xa-input').count(),0)
  await page.click('[data-alternate]')
  assert.equal(await page.inputValue('#xa-input'),'"hello"')
  assert(!(await page.isChecked('.xa-adapter input')))
  await page.close()
  console.log('xAI',width,'gallery passed')
}

try {
  for(const width of [1280,390,320]) {
    for (const ux of [false,true]) await trial(width,ux)
    await gallery(width)
  }
  assert.deepEqual(errors,[])
} finally {await releaseBrowser(browser)}

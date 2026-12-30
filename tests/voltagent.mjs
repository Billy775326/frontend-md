import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser = await acquireBrowser()
const errors = []
async function trial(width, ux) {
  const mobile = width < 600
  const page = await browser.newPage({viewport:{width,height:760},locale:'zh-CN',offline:true,hasTouch:mobile})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
  page.setDefaultTimeout(8000)
  const get = selector => page.locator(selector)
  const act = selector => mobile ? get(selector).tap() : get(selector).click()
  const focus = selector => get(selector).evaluate(n=>document.activeElement === n)
  const ids = () => get('[data-event]').evaluateAll(rows=>rows.map(n=>Number(n.dataset.event)))
  const selected = () => get('.va-detail-title strong').innerText()
  const report = () => get('.va-report').innerText()
  const fits = async () => assert(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.va-log,.va-bar,.va-link,.va-log button,pre,dialog[open]')]
      .every(n=>n.scrollWidth<=n.clientWidth+1)))
  const snapshot = async () => {
    const pending = page.waitForEvent('download')
    await act('[download]')
    const file = await pending
    assert.equal(file.suggestedFilename(),'importer-083.json')
    return JSON.parse(readFileSync(await file.path(),'utf8'))
  }
  const pause = '[data-to]', filter = '[data-alternate]', link = '[data-link]', payload = '[data-payload]'
  await page.goto(new URL('../dist/voltagent_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await fits()
  await act('[data-view]')
  assert.match(await get('dialog').innerText(),/One repeat attempt/)
  await fits()
  await page.keyboard.press('Escape')
  assert(await focus('[data-view]'))
  assert.equal(await get(filter).count(), Number(ux))
  assert.equal(await get('[data-freeze]').count(), Number(ux))
  assert.equal(await selected(),'#3 / retry')
  if (ux) {
    await act(filter)
    assert.deepEqual(await ids(),[2])
    assert.match(await get('.va-filter').innerText(),/#3/)
    assert.equal(await selected(),'#3 / retry')
    await get(filter).press('Enter')
    assert(await focus(filter))
  }
  await act(pause)
  assert.match(await report(),/Connected · Paused · 3 waiting/)
  assert.equal(await selected(),'#2 / fetch')
  assert.deepEqual(await ids(),[1,2,3])
  await act(payload)
  const details = JSON.parse(await get('pre').innerText())
  assert.equal(details.ms,900)
  assert.equal(details.outcome,'Timeout')
  await get('pre').press('Escape')
  assert(await focus(payload))
  assert.equal(await get('pre').count(),0)
  await act(payload)
  let frozen
  if (ux) {
    assert.match(await get('.va-attempts').innerText(), /Timeout[\s\S]+900 ms[\s\S]+248 ms/)
    await act(filter)
    await act('[data-freeze]')
    frozen = await snapshot()
    assert.deepEqual(frozen.events,[details])
    assert.equal(frozen.buffered,3)
  }
  await act(link)
  assert.match(await report(),/Disconnected · Paused · 3 waiting/)
  await act(link)
  assert.match(await report(),/Gap at #7 · Paused · 4 waiting/)
  assert.equal(await selected(),'#2 / fetch')
  assert.deepEqual(await ids(),ux?[2]:[1,2,3])
  await act('[data-view]')
  await act('dialog button')
  assert(await focus('[data-view]'))
  assert.deepEqual(JSON.parse(await get('pre').innerText()),details)
  for (const size of [768,767,501,500,320,width]) {
    await page.setViewportSize({width:size,height:500})
    await fits()
  }
  await act(payload)
  await act(link)
  assert.match(await report(),/Replay complete · Paused · 5 waiting/)
  assert.equal(await selected(),'#2 / fetch')
  assert.equal(await get(pause).innerText(),'5 newer events · Resume')
  await act(pause)
  assert.match(await report(),/Following/)
  assert.deepEqual(await ids(),[1,2,3,4,5,6,7,8])
  assert.equal(await selected(),'#8 / summary')
  assert(await get('.va-log').evaluate(n=>Math.abs(n.scrollTop+n.clientHeight-n.scrollHeight)<2))
  if (ux) {
    assert.deepEqual(await snapshot(),frozen)
    await act('[data-freeze]')
    assert.deepEqual((await snapshot()).events.map(e=>e.id),[1,2,3,4,5,6,7,8])
  }
  for(const id of [8,7,6,5,4,3,2,1]) {
    await act('[data-event="'+id+'"]')
    assert.match(await selected(),new RegExp('^#'+id+' /'))
    assert.match(await report(),/Paused/)
    assert.equal(await get(pause).innerText(),'Resume following')
  }
  await get(pause).press('Space')
  await act(pause)
  assert(await get('[data-event="2"]').evaluate(n=>{
    const row = n.getBoundingClientRect(),list = n.parentElement.getBoundingClientRect()
    return row.top>=list.top && row.bottom<=list.bottom
  }))
  await act(link)
  assert.deepEqual(await ids(),[1,2,3])
  assert.equal(await selected(),'#3 / retry')
  await act(link)
  await act(pause)
  assert.equal(await get(pause).innerText(),'Resume following')
  await act(link)
  await act(pause)
  assert.deepEqual(await ids(),[1,2,3,4,5,6,8])
  assert.match(await report(),/Gap at #7/)
  await act(link)
  assert.deepEqual(await ids(),[1,2,3,4,5,6,7,8])
  await page.close()
  console.log('VoltAgent',width,ux?'UX':'DESIGN','passed')
}

async function gallery(width) {
  const page = await browser.newPage({offline:true,viewport:{width,height:810}})
  page.on('pageerror',error=>errors.push(error.message))
  await page.goto(new URL('../examples/gallery/index.html#voltagent',import.meta.url).href)
  await page.click('[data-event="2"]')
  await page.click('[data-alternate]')
  await page.click('[data-payload]')
  await page.click('[data-view=info]')
  await page.click('[data-expand]')
  await page.click('[data-entry="1"]')
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('[data-event]').count(),1)
  await page.click('#before')
  assert.equal(await page.locator('[data-event]').count(),3)
  await page.click('#after')
  assert.equal(await page.locator('[data-event]').count(),1)
  assert.equal(JSON.parse(await page.locator('.va-detail pre').innerText()).id,2)
  assert.equal(await page.locator('[data-to]').innerText(),'3 newer events · Resume')
  await page.click('#reset')
  assert.equal(await page.locator('[data-to]').innerText(),'Pause and inspect')
  assert.equal(await page.locator('.va-detail pre').count(),0)
  await page.close()
  console.log('VoltAgent',width,'gallery passed')
}

try {
  for(const width of [1280,390,320]) {
    for (const ux of [false,true]) await trial(width,ux)
    await gallery(width)
  }
  assert.deepEqual(errors,[])
} finally {await releaseBrowser(browser)}

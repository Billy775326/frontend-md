import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser=await acquireBrowser()
const errors=[]
async function exercise(width,ux) {
  const page=await browser.newPage({offline:true,locale:'zh-CN',hasTouch:width<600,viewport:{width,height:780}})
  page.setDefaultTimeout(7500)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
  const get=s=>page.locator(s)
  const act=s=>width<600?get(s).tap():get(s).click()
  const focused=s=>get(s).evaluate(n=>document.activeElement===n)
  const trim='[data-trim]'
  const play='[data-play]'
  const preview='[data-alternate]'
  const seek='[data-seek]'
  const input=i=>'[data-mark="'+i+'"]'
  const handle=i=>'[data-handle="'+i+'"]'
  const frame=async()=>Number(await get('canvas').getAttribute('data-frame'))
  const download=async(a,b)=>{
    const event=page.waitForEvent('download')
    await act('[download]')
    const output=await event
    assert.equal(output.suggestedFilename(),'ridge-trail-edit.json')
    assert.deepEqual(JSON.parse(readFileSync(await output.path(),'utf8')),
      {source:'ridge-trail',fps:24,inFrame:a,outFrameExclusive:b})
  }
  const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
    [...document.querySelectorAll('.rw-stage,.rw-transport,.rw-mark,.rw-actions')].every(n=>n.scrollWidth<=n.clientWidth+1)))
  await page.goto(new URL('../dist/runwayml_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await fits()
  await act('[data-view]')
  assert.match(await get('dialog').innerText(),/Trim marks/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-view]'))
  await act('[data-view]')
  await act('dialog button')
  const still=()=>page.evaluate(()=>document.querySelector('canvas').toDataURL())
  const first=await still()
  await act(play)
  await page.waitForFunction(()=>Number(document.querySelector('canvas').dataset.frame)>=3)
  await act(play)
  const paused=await frame()
  await page.waitForTimeout(100)
  assert.equal(await frame(),paused)
  assert(first!==await still())
  await get(seek).press('End')
  assert.equal(await frame(),383)
  const lake=await still()
  assert(first!==lake)
  await act(trim)
  assert.equal(await frame(),96)
  await get(seek).press('End')
  assert.equal(await frame(),239)
  await get(seek).press('ArrowLeft')
  assert.equal(await frame(),216)
  await get(seek).press('Shift+ArrowLeft')
  assert.equal(await frame(),215)
  await download(96,240)
  await act(trim)
  assert.equal(await frame(),0)
  await download(0,384)
  if (ux) {
    await page.evaluate(()=>{
      window.framesDrawn=[]
      new MutationObserver(changes=>{
        for(const change of changes) {
          const n=change.target
          if(n.isConnected && n.tagName==='CANVAS') framesDrawn.push(+n.dataset.frame)
        }
      }).observe(document.querySelector('#scene'),{subtree:true,attributes:true,attributeFilter:['data-frame']})
    })
    await act(preview)
    assert.match(await get('.rw-state').innerText(),/Loop · 04–10/)
    await download(0,384)
    await page.waitForFunction(()=>framesDrawn.some((n,i)=>i && n<framesDrawn[i-1]),null,{timeout:14000})
    assert(await page.evaluate(()=>framesDrawn.length>5 && framesDrawn.every(f=>f>=96 && f<240)))
    await get(preview).press('Escape')
    assert.equal(await frame(),0)
    assert(await focused(preview))
    await get(input(0)).press('ArrowUp')
    await get(input(1)).press('ArrowDown')
    assert.equal(await get(handle(0)).inputValue(),'97')
    assert.equal(await get(handle(1)).inputValue(),'239')
    await get(handle(0)).press('ArrowLeft')
    await get(handle(1)).press('ArrowRight')
    assert.equal(await get(input(0)).inputValue(),'96')
    assert.equal(await get(input(1)).inputValue(),'240')
    for (const [i,value] of [[0,'-1'],[0,''],[0,'4.5'],[1,'96'],[1,'77'],[1,'385']]) {
      await get(input(i)).fill(value)
      assert(await get(trim).isDisabled())
      assert(await get(preview).isDisabled())
      assert(await get('#rw-error').isVisible())
      await get(input(i)).fill(i?'240':'96')
    }
    await act(trim)
    for(const i of [0,1]) {
      const bar=get(handle(i))
      await bar.scrollIntoViewIfNeeded()
      const box=await bar.boundingBox()
      const x=box.x+box.width*(i?.76:.39),y=box.y+box.height/2
      if(width<600) await page.touchscreen.tap(x,y)
      else await page.mouse.click(x,y)
      assert.notEqual(await bar.inputValue(),i?'240':'96')
    }
    await get(input(0)).fill('120')
    await get(input(1)).fill('168')
    await act(preview)
    await download(96,240)
    await act(preview)
    await act('[data-apply]')
    await download(120,168)
    await act(trim)
    await page.evaluate(()=>{
      window.savedContext=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=()=>null
    })
    await act(preview)
    assert(await get('[data-retry]').isVisible())
    assert(await get(play).isDisabled())
    await page.evaluate(()=>HTMLCanvasElement.prototype.getContext=window.savedContext)
    await act('[data-retry]')
    assert.equal(await get(play).innerText(),'Pause')
    assert((await frame())>=120 && (await frame())<168)
    await act(preview)
    for(const size of [409,410,710,711,320]) {
      await page.setViewportSize({width:size,height:480})
      await fits()
      assert.equal(await get(input(0)).inputValue(),'120')
    }
  }
  await page.close()
  console.log('Runway',width,ux?'UX':'DESIGN','passed')
}
try{
  for(const width of [1280,390,320]) for(const ux of [false,true]) await exercise(width,ux)
  assert.deepEqual(errors,[])
}finally{await releaseBrowser(browser)}

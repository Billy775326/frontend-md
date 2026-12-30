import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
const browser = await acquireBrowser()
const errors=[]
async function exercise(width,ux) {
  const touch=width<600
  const page=await browser.newPage({offline:true,hasTouch:touch,viewport:{width,height:790},locale:'zh-CN'})
  page.setDefaultTimeout(6500)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
  const get=s=>page.locator(s)
  const act=s=>touch?get(s).tap():get(s).click()
  const text=s=>get(s).innerText()
  const focused=s=>get(s).evaluate(n=>n===document.activeElement)
  const input='#rp-seed'
  const render='[data-render]'
  const preset='[data-preset]'
  const diff='[data-alternate]'
  const original='[data-run="17"]'
  const latest='[data-run=latest]'
  const copy=key=>'[data-copy='+key+']'
  const json=key=>'[data-json='+key+']'
  const run17={model:'ridge:v3',seed:41,crop:'landscape'}
  const image=async()=>get('.rp-output img').evaluate(async img=>{
    await img.decode()
    return {width:img.naturalWidth,height:img.naturalHeight,data:img.src.slice(img.src.indexOf(',')+1)}
  })
  const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
    [...document.querySelectorAll('.rp-grid,.rp-output,.rp-draft,.rp-row,.rp-code')].every(n=>n.scrollWidth<=n.clientWidth+1)),
    'Overflow at '+page.viewportSize().width)
  const snapshot=async expected=>{
    assert.deepEqual(JSON.parse(await text(json('saved'))),expected)
    await act(copy('saved'))
    assert.deepEqual(await page.evaluate(()=>JSON.parse(window.lastCopy)),expected)
  }
  const download=async (id,png)=>{
    const ready=page.waitForEvent('download')
    await act('[download]')
    const file=await ready
    assert.equal(file.suggestedFilename(),'ridge-'+id+'.png')
    assert(readFileSync(await file.path()).equals(Buffer.from(png.data,'base64')))
  }
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{async writeText(value){
      if(window.denied) throw new DOMException('No clipboard','NotAllowedError')
      if(window.slow) await new Promise(resolve=>window.finish=resolve)
      window.lastCopy=value
    }}})
  })
  await page.goto(new URL('../dist/replicate_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  const saved=await image()
  assert.equal(saved.width,960)
  assert.equal(saved.height,720)
  await fits()
  await act('[data-view]')
  assert.match(await text('dialog'),/Seed 41/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-view]'))
  await act('[data-view]')
  await act('dialog button')
  await act(preset)
  assert.match(await text('.rp-status'),/Unsaved seed 92/)
  await snapshot(run17)
  await download(17,saved)
  if(ux) {
    await get(diff).press('Enter')
    assert(await focused(diff))
    assert.match(await text('#rp-diff'),/− seed 41\n\+ seed 92/)
    await act(copy('draft'))
    assert.deepEqual(await page.evaluate(()=>JSON.parse(window.lastCopy)),{...run17,seed:92})
    await act(preset)
    assert.equal(await text('#rp-diff'),'No changes')
    await act(diff)
    assert(await get('#rp-diff').isHidden())
    await act(preset)
    await act(diff)
  }
  await act('[data-crop=square]')
  if(ux) assert.match(await text('#rp-diff'),/\+ crop square/)
  for(const raw of ['','-1','1e3','012','41.5','10000','<b>3</b>']) {
    await get(input).fill(raw)
    assert.equal(await get(input).inputValue(),raw)
    assert.equal(await get(input).getAttribute('aria-invalid'),'true')
    assert(await get(render).isDisabled())
    assert.match(await text('#rp-error'),/digits/)
    if(ux) assert(await get(copy('draft')).isDisabled())
  }
  for(const raw of ['0','9999','92']) {
    await get(input).fill(raw)
    assert(await get(render).isEnabled())
    assert.equal(await get(input).getAttribute('aria-invalid'),'false')
  }
  assert((await image()).data===saved.data)
  await act(render)
  await snapshot({...run17,seed:92,crop:'square'})
  const next=await image()
  assert(next.data!==saved.data)
  assert.equal(next.height,960)
  await download(18,next)
  await act(original)
  assert((await image()).data===saved.data)
  await snapshot(run17)
  await act(latest)
  await act('[data-crop=landscape]')
  await act(preset)
  await page.evaluate(()=>{
    window.restore=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=()=>null
  })
  await act(render)
  assert.match(await text('.rp-message'),/Rendering failed/)
  assert.equal(await get(input).inputValue(),'41')
  assert((await image()).data===next.data)
  await snapshot({...run17,seed:92,crop:'square'})
  await page.evaluate(()=>HTMLCanvasElement.prototype.getContext=window.restore)
  await act(render)
  assert.match(await text('.rp-message'),/Run 19 complete/)
  assert((await image()).data===saved.data,'Repeating the seed and crop must reproduce the PNG')
  await page.evaluate(()=>window.denied=true)
  for(const key of ux?['saved','draft']:['saved']){
    await act(copy(key))
    assert.match(await text('[data-receipt='+key+']'),/manually/)
    assert.equal(await page.evaluate(()=>getSelection().toString()),await text(json(key)))
  }
  if(ux) {
    await page.evaluate(()=>{window.denied=false;window.slow=true})
    await act(copy('draft'))
    await get(input).fill('514')
    await page.evaluate(()=>window.finish())
    assert.equal(await text('[data-receipt=draft]'),'')
    for(const w of [550,551,1023,1024,320]) {
      await page.setViewportSize({width:w,height:510})
      await fits()
      await act(original)
      await act(latest)
      await fits()
      assert.equal(await get(input).inputValue(),'514')
    }
  }
  await page.close()
  console.log('Replicate',width,ux?'UX':'DESIGN','passed')
}
async function gallery(width) {
  const p=await browser.newPage({viewport:{width,height:780},offline:true,hasTouch:width<600})
  const act=s=>width<600?p.tap(s):p.click(s)
  const style=()=>p.locator('[data-json=saved]').evaluate(n=>{
    const s=getComputedStyle(n)
    return [s.fontSize,s.color,s.padding,s.borderLeftWidth,s.whiteSpace]
  })
  await p.goto(new URL('../dist/replicate_design_ux.html',import.meta.url).href)
  const expected=await style()
  await p.goto(new URL('../examples/gallery/index.html#replicate',import.meta.url).href)
  await act('#result')
  assert.deepEqual(await style(),expected)
  await act('[data-preset]')
  await act('[data-crop=square]')
  await act('[data-alternate]')
  await act('[data-render]')
  await act('[data-view=info]')
  await p.keyboard.press('Escape')
  assert.equal(JSON.parse(await p.textContent('[data-json=saved]')).seed,92)
  await act('[data-run="17"]')
  assert.equal(JSON.parse(await p.textContent('[data-json=saved]')).seed,41)
  assert.equal(JSON.parse(await p.textContent('[data-json=draft]')).seed,92)
  await act('#result')
  await act('#reset')
  assert.equal(await p.inputValue('#rp-seed'),'41')
  console.log(width,'code block parity, snapshot, draft and reset passed')
  await p.close()
}
try {
  for (const width of [1280,390,320]) await gallery(width)
  for (const width of [1280,390,320]) for(const ux of [false,true]) await exercise(width,ux)
  assert.deepEqual(errors,[])
} finally {await releaseBrowser(browser)}

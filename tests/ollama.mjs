import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser = await acquireBrowser()
const errors = []
async function check(width,ux) {
  const touch = width<600
  const page = await browser.newPage({offline:true,hasTouch:touch,locale:'zh-CN',viewport:{width,height:820}})
  page.setDefaultTimeout(4500)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
  const get = s=>page.locator(s)
  const act = s=>touch?get(s).tap():get(s).click()
  const text = s=>get(s).innerText()
  const focused = s=>get(s).evaluate(el=>el===document.activeElement)
  const platform = n=>'[data-os="'+n+'"]'
  const copy = id=>'[data-copy='+id+']'
  const command = id=>'[data-command='+id+']'
  const sample = '[data-sample]'
  const output = '#ol-output'
  const run = '[data-alternate]'
  const result = '.ol-result'
  const option = n=>'[data-example="'+n+'"]'
  const fits = async ()=>{
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      document.querySelector('.brandbar strong').clientHeight<34 &&
      [...document.querySelectorAll('.ol-inner,.ol-pill,.ol-terminal')].every(n=>n.scrollWidth<=n.clientWidth+1)), 'Overflow at '+width)
  }
  const open = async ()=>{
    await act(sample)
    assert(await get('#ol-list').evaluate(n=>{
      const r=n.getBoundingClientRect()
      return r.left>=0 && r.right<=innerWidth+1 && r.top>=-1 && r.bottom<=innerHeight+1
    }), 'Sample popup outside viewport')
    await fits()
  }
  // A deterministic clipboard exercises denial and a late reply without touching the host.
  await page.addInitScript(()=>{
    window.writes=[]
    Object.defineProperty(navigator,'clipboard',{value:{async writeText(value) {
      if (window.denied) throw new DOMException('Blocked','NotAllowedError')
      if (window.slow) await new Promise(resolve=>window.finishCopy=resolve)
      window.writes.push(value)
    }}})
  })
  await page.goto(new URL('../dist/ollama_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await fits()
  await act('button[data-view]')
  assert.match(await text('#brief'),/Verification/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-view]'))
  await act('[data-view]')
  await act('#brief button')
  await act('summary')
  assert.match(await text('details'),/administrator/)
  for (const [i,os] of ['macOS','Linux','Windows'].entries()) {
    await act(platform(i))
    assert.match(await text('details'),new RegExp(os))
    assert.equal(await get(platform(i)).getAttribute('aria-pressed'),'true')
    for (const key of ['install','verify']) {
      await act(copy(key))
      const value = await get(command(key)).textContent()
      assert.equal(await page.evaluate(()=>writes.at(-1)),value)
      assert.match(await text('[data-receipt='+key+']'),/command copied/)
      if (key==='install') assert(value.endsWith(['.pkg','.deb','.msi'][i]))
      else assert.equal(value,'ollama --version')
    }
    assert(await get(result).isHidden())
    const download = page.waitForEvent('download')
    await act('[download]')
    const file = await download
    assert.equal(file.suggestedFilename(),'ollama-'+os.toLowerCase()+'-guide.txt')
    const guide = readFileSync(await file.path(),'utf8')
    assert(guide.includes(await get(command('install')).textContent()))
    assert(guide.includes('ollama --version'))
    await fits()
  }
  await act('summary')
  await page.evaluate(()=>window.denied=true)
  for (const key of ['install','verify']) {
    await act(copy(key))
    assert.match(await text('[data-receipt='+key+']'),/manually/)
    assert.equal(await page.evaluate(()=>getSelection().toString()),await get(command(key)).textContent())
  }
  await page.evaluate(()=>{window.denied=false;window.slow=true})
  await act(copy('install'))
  await act(platform(0))
  await page.evaluate(()=>window.finishCopy())
  assert.doesNotMatch(await text('.ol-hero'),/copied/)
  if (ux) {
    await act(run)
    assert.match(await text(result),/Version matches/)
    await act(platform(1))
    assert(await get(result).isHidden())
    await open()
    await page.keyboard.press('End')
    assert(await focused(option(2)))
    assert.equal(await get(option(0)).getAttribute('aria-pressed'),'true')
    await page.keyboard.press('Escape')
    assert(await focused(sample))
    await open()
    if (touch) await page.touchscreen.tap(3,200)
    else await page.mouse.click(3,200)
    assert(await get('#ol-list').isHidden())
    await open()
    await act(option(1))
    await act(run)
    assert.match(await text(result),/Expected 1.2.0, got 1.1.0/)
    await open()
    await act(option(2))
    assert(await get(result).isHidden())
    await act(run)
    assert.match(await text(result),/Command unavailable/)
    await get(sample).press('ArrowUp')
    await page.keyboard.press('Home')
    await page.keyboard.press('Enter')
    await act(run)
    assert.match(await text(result),/Version matches/)
    for(const [raw,expected] of [['','Output required'],['error 1.2.0','Unrecognized output'],
      ['ollama version is 1.2.00','Version mismatch'],['ollama version is 1.2.0\nfailed','Unrecognized output'],
      [' ollama version is 1.2.0 ','Version matches']]) {
      await get(output).fill(raw)
      assert(await get(result).isHidden())
      await act(run)
      assert((await text(result)).includes(expected))
    }
    await act(run)
    assert(await get(result).isHidden())
    await get(output).fill('Linux draft')
    await act(platform(2))
    assert.equal(await get(output).inputValue(),'ollama version is 1.2.0')
    await act(platform(1))
    assert.equal(await get(output).inputValue(),'Linux draft')
    for (const w of [354,355,389,390,590,591]) {
      await page.setViewportSize({width:w,height:460})
      await get(sample).evaluate(n=>n.scrollIntoView({block:'center'}))
      await open()
      await page.keyboard.press('Escape')
    }
  }
  await page.close()
  console.log('Ollama',width,ux?'UX':'DESIGN','passed')
}
try {
  for(const width of [1280,390,320]) for(const ux of [false,true]) await check(width,ux)
  assert.deepEqual(errors,[])
} finally { await releaseBrowser(browser) }

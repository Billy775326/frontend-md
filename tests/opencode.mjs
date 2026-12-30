import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
async function exercise(width,ux) {
  const touch = width<600
  const page = await browser.newPage({viewport:{width,height:740},offline:true,locale:'zh-CN',hasTouch:touch})
  page.setDefaultTimeout(6000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
  const get = s=>page.locator(s)
  const act = s=>touch?get(s).tap():get(s).click()
  const focused = s=>get(s).evaluate(n=>document.activeElement===n)
  const select = (key,value)=>act('[data-'+key+'="'+value+'"]')
  const copy = '[data-copy]'
  const receipt = '[data-receipt]'
  const help = '[data-alternate]'
  const draft = '#oc-paste'
  const verdict = '[data-verdict]'
  const line = '.oc-line pre'
  const display = '[data-display]'
  const check = async (raw,expected)=>{
    await get(draft).fill(raw)
    assert.equal(await get(verdict).textContent(),'')
    await act('[data-test]')
    assert.match(await get(verdict).innerText(),expected)
    assert.equal(await get(draft).inputValue(),raw)
  }
  const fits = async ()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
    [...document.querySelectorAll('.oc-shell,.oc-body,.oc-controls,.oc-line')].every(n=>n.scrollWidth<=n.clientWidth+1)),
    'Overflow '+page.viewportSize().width)
  await page.addInitScript(()=>{
    // Keep test copies isolated from the user's clipboard.
    Object.defineProperty(navigator,'clipboard',{value:{async writeText(value) {
      if (window.denied) throw new DOMException('Blocked','NotAllowedError')
      if (window.waiting) await new Promise(resolve=>window.finish=resolve)
      window.buffer=value
    }}})
  })
  await page.goto(new URL('../dist/opencode.ai_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await fits()
  await act('[data-view]')
  assert.match(await get('dialog').innerText(),/twelve files/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-view]'))
  await act('[data-view]')
  await act('dialog button')
  await act('summary')
  assert.match(await get('details').innerText(),/trailing backslash/)
  if (ux) {
    await get(help).press('Enter')
    assert(await focused(help))
    assert.equal(await get(help).getAttribute('aria-expanded'),'true')
    assert.match(await get('#oc-help').innerText(),/Single JSON object/)
    await check('   ',/Paste the command/)
    await check('$ sample inspect --format json',/prompt included/)
    await check('sample inspect --format json\n{ "files": 12 }',/Output included/)
    await check('sample inspect --format json\n',/trailing whitespace/)
    await check('sample inspect --format text',/Text differs/)
    await check('sample inspect\n--format json',/Line breaks differ/)
    await check('<b>Not a command</b>',/Text differs/)
    await act('[data-clear]')
    assert(await focused(draft))
    assert.equal(await get(draft).inputValue(),'')
  }
  for(const format of ['text','json']) {
    await select('format',format)
    if (ux) assert.match(await get('#oc-help').innerText(),format==='text'?/Plain text summary/:/Single JSON object/)
    for(const multi of [1,0]) {
      await select('multi',multi)
      if (ux) assert.equal(await get(verdict).textContent(),'')
      const raw = 'sample inspect'+(multi?' '+String.fromCharCode(92)+'\n  ':' ')+'--format '+format
      for(const commandOnly of [false,true]) {
        if (commandOnly) await act(display)
        assert.equal(await get('.oc-shell samp').isVisible(),!commandOnly)
        assert.equal(await get(line).textContent(),raw)
        assert.equal(await get('.oc-line span').isVisible(),!commandOnly)
        await act(copy)
        const copied = await page.evaluate(()=>window.buffer)
        assert.equal(copied,raw)
        assert.match(await get(receipt).innerText(),multi?/two lines/:/one command line/)
        assert(await get('details').evaluate(n=>n.open))
        if (ux) await check(copied,/Exact match/)
        await fits()
      }
      await get(display).press('Enter')
      assert(await focused(display))
      if (ux) assert.equal(await get(draft).inputValue(),raw)
    }
  }
  await act('summary')
  assert(!await get('details').evaluate(n=>n.open))
  await page.evaluate(()=>window.denied=true)
  await select('multi',1)
  await act(copy)
  const selected = ()=>page.evaluate(()=>getSelection().toString())
  assert.equal(await selected(),await get(line).textContent())
  assert.match(await get(receipt).innerText(),/manually/)
  if (ux) {
    await act(help)
    assert.equal(await selected(),await get(line).textContent())
    assert(await get('#oc-help').isHidden())
    assert(await focused(help))
    await act(help)
    assert.equal(await selected(),await get(line).textContent())
    await check('verylong'.repeat(80),/Line breaks differ/)
    for (const w of [365,366,520,521,760,761]) {
      await page.setViewportSize({width:w,height:440})
      await fits()
    }
  }
  await page.evaluate(()=>{window.denied=false;window.waiting=true})
  await act(copy)
  assert.match(await get(receipt).innerText(),/Copying/)
  await select('format','text')
  await page.evaluate(()=>window.finish())
  assert.equal(await get(receipt).textContent(),'')
  await page.close()
  console.log('OpenCode AI',width,ux?'UX':'DESIGN','passed')
}
// Exercise the actual browser clipboard separately from the simulated failures.
async function pasteInBrowser(width) {
  const p=await browser.newPage({offline:true,hasTouch:width!==1280,permissions:['clipboard-read','clipboard-write'],viewport:{width,height:740}})
  await p.goto(new URL('../dist/opencode.ai_design_ux.html',import.meta.url).href)
  const act=async s=>width<600?p.tap(s):p.click(s)
  for(const n of [0,1]){
    await act('[data-multi="'+n+'"]')
    await act('[data-copy]')
    await p.locator('[data-receipt]').filter({hasText:'Copied'}).waitFor({timeout:10000})
    await p.focus('textarea')
    await p.keyboard.press('Control+v')
    assert.equal(await p.inputValue('textarea'),await p.textContent('.oc-line pre'))
    await act('[data-test]')
    assert.match(await p.innerText('[data-verdict]'),/Exact match/)
    await act('[data-clear]')
  }
  console.log('Browser copy and keyboard paste',width,'passed')
  await p.close()
}
try {
  for(const width of [1280,390,320]) await pasteInBrowser(width)
  for(const width of [1280,390,320]) for(const ux of [false,true]) await exercise(width,ux)
  assert.deepEqual(errors,[])
} finally { await releaseBrowser(browser) }

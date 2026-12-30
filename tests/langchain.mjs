import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
const calls = [
  {id:'span_a1',name:'Search 01',ms:122,hits:6},
  {id:'span_b2',name:'Search 02',ms:415,hits:3},
  {id:'span_c3',name:'Search 03',ms:81,hits:8},
]
try {
  for (const width of [1280,390,320]) for (const ux of [false,true]) {
    const touch = width < 768
    const page = await browser.newPage({offline:true,locale:'zh-CN',isMobile:touch,hasTouch:touch,
      permissions:['clipboard-read','clipboard-write'],viewport:{width,height:844}})
    page.setDefaultTimeout(4000)
    page.on('pageerror',error => errors.push(error.message))
    await page.goto(new URL('../dist/langchain_design' + (ux ? '_ux' : '') + '.html',import.meta.url).href)
    const get = selector => page.locator(selector)
    const use = async selector => touch ? get(selector).tap() : get(selector).click()
    const key = name => page.keyboard.press(name)
    const focused = selector => get(selector).evaluate(el=>el===document.activeElement)
    const fits = async () => assert(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth &&
      [...document.querySelectorAll('button')].every(b=>b.scrollWidth <= b.clientWidth+1)),
    'Control overflow at ' + page.viewportSize().width)
    const order = () => get('[data-call]').evaluateAll(nodes=>nodes.map(n=>n.dataset.call))
    async function selection({id,name,ms,hits}) {
      assert.equal(await get('[data-call][aria-pressed=true]').getAttribute('data-call'),id)
      assert((await get('.lc-inspect h3').innerText()).includes(name))
      const path = await get('.lc-path').innerText()
      for (const value of [id,'planner_9',ms+' ms']) assert(path.includes(value))
      assert((await get('.lc-io').textContent()).includes(hits+' hits'))
      if (ux) {
        assert(path.includes('run_084'))
        assert((await get('.lc-legend').innerText()).includes(id))
        assert((await get('.lc-finding').innerText()).includes(Math.round(ms/618*100)+'%'))
        const index = (await order()).indexOf(id)
        assert.equal(await get('.lc-wire path.lc-lit').count(),2)
        assert.equal(await get('.lc-wire path.lc-lit:nth-child('+(index+1)+')').count(),2)
      }
      await fits()
    }
    const plot = '[data-alternate]'
    const selected = '[data-call][aria-pressed=true]'
    const raw = '[data-raw]'
    await selection(calls[0])
    await use('[data-view]')
    assert(await get('#brief').isVisible())
    await use('#brief button')
    assert(await focused('[data-view]'))
    await use('[data-view]')
    await key('Escape')
    assert(await get('#brief').isHidden())
    if (ux) {
      await use(plot)
      assert(await focused(plot))
      assert.deepEqual(await get('.lc-duration').allTextContents(),['122 ms','415 ms','81 ms'])
      const bars = await get('.lc-track span').evaluateAll(rows=>rows.map(el=>el.getBoundingClientRect().width))
      for (const [i,call] of calls.entries()) assert(Math.abs(bars[i]/bars[1] - call.ms/415) < .005)
      await use('[data-slowest]')
      await selection(calls[1])
      assert(await focused(selected))
      await use('[data-order=duration]')
      assert.deepEqual(await order(),['span_b2','span_a1','span_c3'])
      await selection(calls[1])
      await get(selected).press('ArrowDown')
      await selection(calls[0])
      await use('[data-order=sequence]')
      assert.deepEqual(await order(),calls.map(c=>c.id))
      await selection(calls[0])
    }
    await use('[data-call=span_b2]')
    await selection(calls[1])
    if (ux) {
      await use('[data-inspect]')
      assert(await focused('.lc-inspect h3'))
      assert((await get('.lc-finding').innerText()).includes('293 ms'))
      await use('[data-back]')
      assert(await focused(selected))
    }
    await use('[data-copy]')
    const reference = ux ? 'run_084 / planner_9 / span_b2 / Search 02 / 415 ms' : 'span_b2'
    await page.waitForFunction(async expected => await navigator.clipboard.readText() === expected,reference)
    assert((await get('.lc-inspect .lc-feedback').textContent()).includes(reference))
    await use(raw)
    assert.equal(JSON.parse(await get('pre').textContent()).id,'span_b2')
    await use('[data-call=span_c3]')
    await selection(calls[2])
    assert.equal(await get('.lc-inspect .lc-feedback').textContent(),'')
    assert(await get('.lc-restricted').isVisible())
    const restricted = JSON.parse(await get('pre').textContent())
    assert.equal(restricted.restricted,true)
    assert(!('result' in restricted))
    assert(!(await get('.lc-inspect').innerText()).includes('direct services. No transfers'))
    const pending = page.waitForEvent('download')
    await use('[data-export]')
    const file = await pending
    assert.equal(file.suggestedFilename(),'run_084.json')
    const trace = JSON.parse(await readFile(await file.path(),'utf8'))
    assert.deepEqual(trace.calls.map(c=>c.id),calls.map(c=>c.id))
    assert(!('result' in trace.calls[2]))
    assert.equal(trace.calls[2].hits,8)
    assert.equal(trace.calls[2].ms,81)
    await key('Escape')
    assert(await get('pre').isHidden())
    assert(await focused(raw))
    await use(raw)
    await use(raw)
    if (ux) {
      await key('Escape')
      assert(await get('.lc-scale').isHidden())
      await selection(calls[2])
      await use(plot)
      await use('[data-order=duration]')
      await use(plot)
      await selection(calls[2])
      await use(plot)
      assert.equal(await get('[data-order=duration]').getAttribute('aria-pressed'),'true')
    }
    await get(selected).press('Home')
    await get(selected).press('End')
    await selection(calls[2])
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}))
    await use('[data-copy]')
    const input = get('textarea')
    assert(await focused('textarea'))
    assert.equal(await input.inputValue(),ux ? 'run_084 / planner_9 / span_c3 / Search 03 / 81 ms' : 'span_c3')
    assert(await input.evaluate(el=>el.selectionStart===0 && el.selectionEnd===el.value.length))
    await use('[data-call=span_b2]')
    assert.equal(await input.count(),0)
    if (!touch) {
      await use(raw)
      for (const w of [1440,961,960,769,768,586,585,411,410,320]) {
        await page.setViewportSize({width:w,height:640})
        await selection(calls[1])
      }
    }
    await page.close()
    console.log(width, ux?'UX':'DESIGN','passed')
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

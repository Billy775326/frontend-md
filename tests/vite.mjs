import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280,390,320]) {
    const touch = width < 700
    const page = await browser.newPage({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:785}})
    page.setDefaultTimeout(5000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.vi-report')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.vi-detail,.vi-hero,.vi-row,.vi-grid')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#vite':'../dist/vite_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Build inputs')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Entry','Mode','Timing'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/Main browser bundle/)
        await hit(page.getByRole('button',{name:'Back to report'}))
        await act('Build inputs')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      const phase = n=>'[data-phase="'+n+'"]'
      const values = [82,420,48]
      const earlier = [180,440,80]
      const plugins = ['imports','styles','assets']
      const inspect = async n=>{
        assert.equal(await get(phase(n)).getAttribute('aria-expanded'),'true')
        assert.equal(await get('[data-phase][aria-expanded=true]').count(),1)
        assert.equal(await get('.vi-detail strong').innerText(),'plugin: '+plugins[n-1])
        assert((await get('.vi-detail').innerText()).includes('#238 · '+values[n-1]+' ms'))
        await fits()
      }
      const bars = async (percent,compare)=>{
        const data = await get('.vi-track').evaluateAll(rows=>rows.map(row=>{
          const bar = row.querySelector('.vi-bar')
          return [row.querySelector('b').innerText,bar.querySelector('i').getBoundingClientRect().width/bar.getBoundingClientRect().width]
        }))
        assert.equal(data.length,compare?6:3)
        const runs = compare?values.flatMap((v,i)=>[v,earlier[i]]):values
        for (const [i,v] of runs.entries()) {
          const base = compare&&i%2?700:550
          assert.equal(data[i][0],percent?(100*v/base).toFixed(1)+'%':v+' ms')
          assert(Math.abs(data[i][1]-v/(percent?base:compare?700:550))<0.001)
        }
      }
      await bars(false,false)
      await act('Inspect resolve')
      await inspect(1)
      await get(phase(1)).press('ArrowDown')
      assert(await focused(phase(2)))
      await inspect(2)
      await page.keyboard.press('End')
      await inspect(3)
      await page.keyboard.press('Home')
      await inspect(1)
      await act('Hide plugin')
      assert(await focused(phase(1)))
      await act('Inspect emit')
      await page.keyboard.press('ArrowUp')
      await inspect(2)
      await page.keyboard.press('Escape')
      assert(await focused(phase(2)))
      await act('Inspect transform')
      if (ux) {
        await act('Compare previous build')
        assert(await focused('[data-compare]'))
        await bars(false,true)
        await inspect(2)
        await act('Show time shares')
        await bars(true,true)
        await inspect(2)
        assert.match(await get('.vi-detail').innerText(),/420 ms of 550 ms · 76.4%/)
        assert.match(await get('.vi-detail').innerText(),/440 ms of 700 ms · 62.9%/)
        assert.match(await get('.vi-detail').innerText(),/-20 ms · \+13.5 percentage points/)
        if (gallery) {
          await page.click('#before')
          await bars(false,false)
          await page.click('#after')
          await bars(true,true)
        }
        if (width===390&&!gallery) for (const w of [761,760,511,510,390]) {
          await page.setViewportSize({width:w,height:785})
          await fits()
          await bars(true,true)
        }
      }
      await act('Simulate missing timing')
      assert(await focused('[data-missing]'))
      assert.match(await get('[role=alert]').innerText(),/Transform timing missing/)
      assert.equal(await get('.vi-total strong').innerText(),'Incomplete')
      assert.equal(await get(phase(2)+' .vi-track b').first().innerText(),'Missing')
      assert.equal(await get(phase(2)+' .vi-track').first().locator('i').count(),0)
      assert.doesNotMatch(await get('.vi-detail').innerText(),/420 ms|76.4%|percentage points/)
      if (ux) assert(await get('[data-alternate]').isDisabled())
      await fits()
      await act('Build inputs')
      await page.keyboard.press('Escape')
      assert.match(await get('.vi-detail').innerText(),/#238 · Missing/)
      await act('Restore transform timing')
      await inspect(2)
      await bars(ux,ux)
      if (ux) {
        await act('Use durations')
        await bars(false,true)
        await act('Hide previous build')
        await bars(false,false)
        await inspect(2)
      }
      await act('Inspect transform')
      assert.equal(await get('.vi-detail').count(),0)
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

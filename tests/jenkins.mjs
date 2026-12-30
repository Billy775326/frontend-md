import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
const excerpt = ['080 Form validation suite','081 Loading fixture','082 missing sample.csv',
  '083 Unit tests stopped','084 Exit code 1']
try {
  for (const width of [1280,390,320]) {
    const touch = width < 700
    const page = await browser.newPage({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:785}})
    page.setDefaultTimeout(5000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.jk-build')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const log = get('.jk-log')
    const latest = async ()=>assert(await log.evaluate(el=>el.scrollHeight-el.clientHeight-el.scrollTop<2))
    const position = ()=>log.evaluate(el=>[el.scrollTop,el.scrollLeft])
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,a,.jk-reading,.jk-pin')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    async function download(name,range) {
      const [file] = await Promise.all([page.waitForEvent('download'),hit(root.getByRole('link',{name}))])
      assert.equal(file.suggestedFilename(),'atlas-419-'+range+'.log')
      return readFileSync(await file.path(),'utf8').trimEnd().split('\n')
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#jenkins':
        '../dist/jenkins_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await latest()
      assert.equal(await get('[data-alternate]').count(),Number(ux))
      await act('Build metadata')
      if (gallery) {
        if (ux) {
          for (const open of [true,false]) {
            await hit(page.locator('[data-expand]'))
            assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
          }
        }
        for (const [i,name] of ['Agent','Trigger','Log format'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('dialog').innerText(),/Linux worker 03/)
        await hit(page.getByRole('button',{name:'Back to console'}))
        await act('Build metadata')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      for (const n of [73,79,86]) {
        await hit(get('[data-stage="'+n+'"]'))
        assert.equal(await get('[aria-current]').getAttribute('data-line'),String(n))
        assert.equal(await get('[data-stage][aria-pressed=true]').getAttribute('data-stage'),String(n))
        assert(await focused('.jk-log'))
      }
      await get('[data-error]').press('Enter')
      assert.match(await get('.jk-reading h3').first().innerText(),/Line 082/)
      assert.equal(await get('[aria-current] code').innerText(),'missing sample.csv')
      assert(await log.evaluate(el=>[80,81,82,83,84].every(n=>{
        const line = el.querySelector('[data-line="'+n+'"]').getBoundingClientRect()
        return line.top>=el.getBoundingClientRect().top && line.bottom<=el.getBoundingClientRect().bottom
      })))
      if (ux) {
        assert.match(await get('.jk-pin').innerText(),/081 Loading fixture → 082 Missing file → 084 Exit code 1/)
        assert.deepEqual(await download('Save five lines','80-84'),excerpt)
        await fits()
        await act('Pin failure')
        assert(await focused('[data-alternate]'))
        await act('Remove bookmark')
        assert.equal(await get('[data-return]').count(),0)
        assert.match(await get('.jk-pin').innerText(),/Fixture missing/)
        await act('Pin failure')
        assert.deepEqual(await download('Save five lines','80-84'),excerpt)
      }
      await log.evaluate(el=>el.scrollLeft=20)
      const paused = await position()
      await act('Append 3 lines')
      assert.deepEqual(await position(),paused)
      assert.match(await get('[role=status]').innerText(),/3 newer lines/)
      await act('Back to latest')
      await latest()
      await act('Append 3 lines')
      await latest()
      assert(await get('[data-append]').isDisabled())
      assert.match(await get('[role=status]').innerText(),/End of log/)
      const full = await download('Download log','73-99')
      assert.equal(full.length,27)
      assert.deepEqual(full.slice(7,12),excerpt)
      await act(ux?'Return to line 082':'Jump to error')
      assert.equal(await get('[aria-current]').getAttribute('data-line'),'82')
      await act('Rotate log')
      assert(await focused('[data-latest]'))
      assert(await get('[data-trim]').isDisabled())
      assert.match(await get('[role=status]').innerText(),/092–099/)
      assert.equal(await log.count(),0)
      if (ux) {
        await act('View saved excerpt')
        assert.equal(await get('[data-line]').count(),5)
        assert.deepEqual(await get('[data-line]').evaluateAll(rows=>rows.map(r=>r.firstChild.textContent+' '+r.lastChild.textContent)),excerpt)
        assert.deepEqual(await download('Save five lines','80-84'),excerpt)
        if (gallery) {
          await page.click('#before')
          assert.equal(await log.count(),0)
          await page.click('#after')
          assert.equal(await get('[data-line]').count(),5)
        }
        if (!gallery && width===390) for (const w of [801,800,471,470,390]) {
          await page.setViewportSize({width:w,height:785})
          await fits()
        }
      }
      await fits()
      await act('Back to latest')
      assert.deepEqual(await download('Download log','92-99'),full.slice(-8))
      await act('Restart')
      assert(await focused('[data-error]'))
      if (ux) {
        await log.press('Home')
        await get('[role=status]').filter({hasText:'Following paused'}).waitFor()
        await page.waitForFunction(()=>document.querySelector('.jk-log').scrollTop===0)
        assert.equal(await get('[aria-current]').getAttribute('data-line'),'73')
        await act('Append 3 lines')
        assert.equal((await position())[0],0)
        await act('Back to latest')
        await latest()
      }
      await act('Rotate log')
      await act('Jump to error')
      assert.equal(await log.count(),0)
      if (ux) assert(await get('[data-alternate]').isDisabled())
      await act('Back to latest')
      assert.equal(await get('[data-line]').count(),8)
      await act('Restart')
      await latest()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280,390,320]) {
    const touch = width < 800
    const page = await browser.newPage({locale:'zh-CN',offline:true,hasTouch:touch,viewport:{width,height:800}})
    page.setDefaultTimeout(4500)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.cu-patch')
    const local = selector => root.locator(selector)
    const hit = locator => touch ? locator.tap() : locator.click()
    const act = name => hit(root.getByRole('button',{name,exact:true}))
    const focused = selector => local(selector).evaluate(node=>node===document.activeElement)
    const fits = async () => assert(await root.evaluate(el=>
      document.documentElement.scrollWidth <= innerWidth &&
      [el,...el.querySelectorAll('button,pre,code,.cu-actions,.cu-ruler,.cu-line')].every(node=>
        !node.clientWidth || node.scrollWidth <= node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    async function file(size,unit) {
      const pending = page.waitForEvent('download')
      await hit(root.getByRole('link',{name:/Download format.ts/}))
      const output = await pending
      assert.equal(output.suggestedFilename(),'format.ts')
      const text = readFileSync(await output.path(),'utf8')
      assert.equal(text,'const size = '+size+'\nconst unit = "'+unit+'"\n\nexport const labelWidth = String(size) + unit\n')
      assert.equal(await local('.cu-bottom code').textContent(),size+unit)
      if (await local('pre').count()) assert.equal(await local('pre').textContent(),text)
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      await page.goto(new URL(gallery?'../examples/gallery/index.html#cursor':
        '../dist/cursor_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('File outline')
      if (gallery) {
        if (ux) {
          await hit(page.locator('[data-expand]'))
          await hit(page.locator('[data-expand]'))
        }
        for(const i of [0,1,2]) await hit(page.locator('[data-entry="'+i+'"]'))
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        await hit(page.getByRole('button',{name:'Back to review'}))
        await act('File outline')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      await act('Inspect file')
      await file(10,'em')
      await page.keyboard.press('Escape')
      assert(await focused('[data-file]'))
      assert.equal(await local('pre').count(),0)
      if (ux) {
        const font = root.getByRole('slider',{name:/Label font/})
        await font.press('Home')
        assert.equal(await font.inputValue(),'12')
        if (touch) {
          await font.tap({position:{x:Math.floor(await font.evaluate(e=>e.clientWidth*0.78)),y:22}})
          assert(Number(await font.inputValue())>12)
        } else await font.press('ArrowRight')
        await font.press('End')
        await act('Reject size change')
        assert(await local('[data-size]').isDisabled())
        await act('Reopen size suggestion')
        await act('Reject unit change')
        assert(await local('[data-unit]').isDisabled())
        if (gallery) {
          await page.click('#before')
          assert.match(await root.innerText(),/Unit retained/)
          await act('Reopen unit suggestion')
          await page.click('#after')
          await act('Reject unit change')
        }
      }
      await act('Accept first change')
      assert.equal(await local('[role=status]').innerText(),ux?'All reviewed':'1 remaining')
      assert(await focused('[data-size]'))
      await act('Inspect file')
      await file(12,'em')
      if (ux) {
        assert.equal(await local('#cu-font').inputValue(),'20')
        assert.deepEqual(await local('.cu-ruler i').evaluateAll(nodes=>nodes.map(e=>e.offsetWidth)),[240,12])
        assert.match(await local('.cu-readings').innerText(),/12em = 240 px/)
        if (width===390) {
          for(const w of [781,780,511,510,320,390]) {
            await page.setViewportSize({width:w,height:800})
            await fits()
          }
        }
      }
      await act('Undo first change')
      await file(10,'em')
      if (ux) {
        assert.match(await root.innerText(),/Unit retained/)
        await act('Reopen unit suggestion')
        assert(await focused('[data-alternate]'))
      }
      await act('Accept unit change')
      await act('Simulate local edit')
      assert(await focused('[data-refresh]'))
      assert.match(await local('[role=alert]').innerText(),/now says 11/)
      assert.equal(await local('[data-size]').count(),0)
      await file(11,'px')
      await fits()
      await act('Refresh size diff')
      assert(await focused('[data-size]'))
      assert.match(await local('[data-mark="−"]').innerText(),/size = 11/)
      await act('Accept first change')
      await file(12,'px')
      await act('Undo first change')
      await file(11,'px')
      await act('Undo unit change')
      await file(11,'em')
      await act('Hide file')
      await fits()
      if (gallery) await page.click('#reset')
      else await page.reload()
      assert.equal(await local('.cu-bottom code').innerText(),'10em')
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

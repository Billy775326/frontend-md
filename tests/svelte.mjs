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
    const root = page.locator('.sv-lesson')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.sv-example,.sv-pane,.sv-result,output,.sv-actions')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#svelte':'../dist/svelte_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Lesson plan')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Counter','Greeting','Reset'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/independent second exercise/)
        await hit(page.getByRole('button',{name:'Back to lesson'}))
        await act('Lesson plan')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      const count = get('#sv-count')
      const greeting = get('#sv-greeting')
      const total = async n=>assert.equal(await get('[data-cell=count] output').textContent(),'Count · '+n)
      const message = async text=>assert.equal(await get('[data-cell=greeting] output').textContent(),text)
      const draft = '  "Welcome,  Alex"  '
      await total(7)
      await count.fill('42')
      await act('Add one')
      await total(43)
      await greeting.fill(draft)
      await message('Welcome,  Alex')
      await act('Reset counter')
      assert(await focused('[data-reset]'))
      assert(!await count.isEditable())
      assert.equal(await count.inputValue(),'0')
      await total(0)
      await act('Add one')
      await total(1)
      assert.equal(await greeting.inputValue(),draft)
      if (ux) {
        assert.match(await get('[data-cell=count] .decision-note').innerText(),/kept at 43/)
        await act('Preview default greeting')
        await message('Starter · Good morning')
        assert(!await greeting.isEditable())
        await total(1)
        await fits()
        if (gallery) {
          await page.click('#before')
          assert.equal(await greeting.inputValue(),draft)
          await page.click('#after')
          await message('Starter · Good morning')
        }
        await get('[data-alternate]').press('Escape')
        assert(await focused('[data-alternate]'))
        assert.equal(await greeting.inputValue(),draft)
      }
      await get('[data-reset]').press('Enter')
      assert.equal(await count.inputValue(),'42')
      await total(43)
      await message('Welcome,  Alex')
      await count.fill('42+1')
      assert(await get('[data-add]').isDisabled())
      assert.match(await get('#sv-count-error').innerText(),/0 to 999/)
      await greeting.fill('"New text"')
      await message('New text')
      await act('Reset counter')
      await total(0)
      await act('Restore local edits')
      assert.equal(await count.inputValue(),'42+1')
      if (ux) {
        await hit(get('[data-cell=count] [data-repair]'))
        assert(await focused('#sv-count'))
        await total(43)
      }
      for (const n of ['','00','-1','1.2','1000']) {
        await count.fill(n)
        assert.equal(await count.getAttribute('aria-invalid'),'true')
        assert(await get('[data-add]').isDisabled())
      }
      await count.fill('999')
      await act('Add one')
      await total(1000)
      for (const text of ['""','"   "','true','"unclosed']) {
        await greeting.fill(text)
        assert.equal(await greeting.getAttribute('aria-invalid'),'true')
        await message('Preview paused')
        await total(1000)
      }
      await fits()
      await act('Add one')
      await total(1001)
      if (ux) {
        await act('Preview default greeting')
        assert.match(await get('[data-cell=greeting] .decision-note').innerText(),/original text and error/)
        await act('Recover my greeting')
        assert.equal(await greeting.inputValue(),'"unclosed')
        await hit(get('[data-cell=greeting] [data-repair]'))
        assert(await focused('#sv-greeting'))
        await message('New text')
      }
      const long = '<i>Text</i> "📚" '+ 'a'.repeat(120)
      await greeting.fill(JSON.stringify(long))
      await message(long)
      assert.equal(await get('output i').count(),0)
      if (ux) await act('Preview default greeting')
      await fits()
      if (!gallery&&width===390) for (const w of [832,831,551,550,390]) {
        await page.setViewportSize({width:w,height:785})
        await fits()
        const split = await get('[data-cell=count] .sv-pane').evaluateAll(c=>c[0].offsetTop===c[1].offsetTop)
        assert.equal(split,w>=832)
      }
      await act('Lesson plan')
      await page.keyboard.press('Escape')
      if (ux) await act('Recover my greeting')
      await message(long)
      await total(1001)
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

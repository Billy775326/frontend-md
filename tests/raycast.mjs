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
    const root = page.locator('.rc-launcher')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const search = get('#rc-input')
    const math = get('#rc-math')
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,dialog,.rc-panel,.rc-content,.rc-actions')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    async function selected(id,label) {
      assert(await focused('#rc-input'))
      assert.equal(await search.getAttribute('aria-activedescendant'),'rc-'+id)
      assert.equal(await get('[aria-selected=true]').getAttribute('id'),'rc-'+id)
      assert.equal(await get('[data-run]').innerText(),label)
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#raycast':'../dist/raycast_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await selected('calendar','Open calendar')
      await fits()
      await act('Command details')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Calendar','Calculator','Scope'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/appointments/)
        await hit(page.getByRole('button',{name:'Back to commands'}))
        await act('Command details')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      await search.fill('cal')
      await search.dispatchEvent('keydown',{key:'Enter',isComposing:true})
      await search.dispatchEvent('keydown',{key:'Enter',repeat:true})
      await selected('calendar','Open calendar')
      await search.press('ArrowDown')
      await selected('calculator','Open calculator')
      await search.press('ArrowDown')
      await selected('remove','Review removal')
      await search.press('Enter')
      assert(await focused('[data-cancel]'))
      assert.match(await get('dialog').innerText(),/personal shortcut/)
      await fits()
      await page.keyboard.press('Escape')
      await selected('remove','Review removal')
      await act('Review removal')
      await act('Cancel')
      await selected('remove','Review removal')
      await search.press('ArrowDown')
      await selected('calendar','Open calendar')
      await search.press('ArrowUp')
      await selected('remove','Review removal')
      await search.fill('calculator')
      await selected('calculator','Open calculator')
      await search.fill('<unknown> & "test"')
      assert.equal(await search.getAttribute('aria-activedescendant'),null)
      assert.equal(await get('[data-run],[data-match],[data-alternate]').count(),0)
      await search.press('Enter')
      assert.match(await get('.rc-empty').innerText(),/No matching/)
      await act('Clear search')
      assert.equal(await search.inputValue(),'')
      await selected('calendar','Open calendar')
      await search.fill('cal')
      if (ux) {
        await act('Preview calculator')
        assert(await focused('[data-alternate]'))
        assert.match(await root.innerText(),/No application opened/)
        assert.equal(await get('output').innerText(),'= 36')
        await math.fill('12 / 0')
        assert.match(await get('output').innerText(),/nonzero/)
        await math.fill('12 +')
        assert.match(await get('output').innerText(),/two numbers/)
        await math.fill('-5.5 * 4')
        assert.equal(await get('output').innerText(),'= -22')
        await act('Back to matches')
        await selected('calendar','Open calendar')
      }
      await act('Open calendar')
      assert.match(await get('.rc-content').innerText(),/Calendar opened/)
      assert(await focused('.rc-content h3'))
      if (ux) {
        await act('Preview calculator')
        assert.equal(await math.inputValue(),'-5.5 * 4')
        assert.match(await root.innerText(),/Calendar remains open/)
        await page.keyboard.press('Escape')
        assert(await focused('[data-peek]'))
        await act('Preview calculator')
        await act('Back to calendar')
        assert.match(await get('.rc-hint').innerText(),/1 launch · Last opened Calendar/)
      }
      await act('Return to commands')
      await hit(get('#rc-calculator'))
      await selected('calculator','Open calculator')
      await search.press('Enter')
      assert.match(await get('.rc-content').innerText(),/Calculator opened/)
      if (ux) assert.match(await get('.rc-hint').innerText(),/2 launches · Last opened Calculator/)
      await math.fill('6 / 4')
      assert.equal(await get('output').innerText(),'= 1.5')
      await page.keyboard.press('Escape')
      await selected('calculator','Open calculator')
      await act('Open calculator')
      assert.equal(await math.inputValue(),'6 / 4')
      await act('Return to commands')
      await hit(get('#rc-calendar'))
      await selected('calendar','Open calendar')
      await hit(get('#rc-remove'))
      await act('Review removal')
      await act('Remove shortcut')
      assert.equal(await get('[data-match]').count(),2)
      await selected('calendar','Open calendar')
      await act('Undo removal')
      assert.equal(await get('[data-match]').count(),3)
      await selected('calendar','Open calendar')
      if (width===390&&!gallery) for(const w of [681,680,390]) {
        await page.setViewportSize({width:w,height:785})
        await fits()
      }
      await search.press('Escape')
      assert.equal(await search.inputValue(),'')
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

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
    const root = page.locator('.wp-terminal')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,.wp-history,.wp-row,.wp-review,.wp-current,.wp-input')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#warp':'../dist/warp_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Session details')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Source','Target','Execution'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/saved command came from Atlas/)
        await hit(page.getByRole('button',{name:'Back to terminal'}))
        await act('Session details')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      const input = get('#wp-line')
      const folder = async target=>assert.equal(await get('.wp-path code').textContent(),'~/projects/'+target)
      const runs = async n=>{
        assert.equal(await get('.wp-foot span').innerText(),'Simulated runs · '+n)
        assert.match(await get('.wp-history').innerText(),/24 passed/)
        assert.equal(await get('.wp-last').count(),n?1:0)
      }
      await act('Recall command')
      assert(await focused('#wp-line'))
      assert.equal(await input.inputValue(),'npm test')
      await runs(0)
      await folder('shore')
      await input.dispatchEvent('keydown',{key:'Enter',isComposing:true})
      assert.equal(await get('[data-run]').count(),0)
      await input.press('Enter')
      assert(await focused('[data-cancel]'))
      await runs(0)
      await page.keyboard.press('Escape')
      assert(await focused('#wp-line'))
      await input.fill('')
      await act('Review command')
      assert(await focused('#wp-line'))
      assert.match(await get('#wp-error').innerText(),/Enter a sample command/)
      const text = '<b>unsupported</b> '+ 'a'.repeat(102)
      await input.fill(text)
      await input.press('Enter')
      assert.equal(await input.inputValue(),text)
      assert.match(await get('#wp-error').innerText(),/Unsupported/)
      assert.equal(await get('[data-run]').count(),0)
      await fits()
      await act('Clear prompt')
      assert(await focused('[data-restore]'))
      await act('Restore draft')
      assert.equal(await input.inputValue(),text)
      assert.equal(await input.getAttribute('aria-invalid'),'true')
      await input.fill('npm run lint')
      await act('Review command')
      await act('Cancel review')
      await input.press('Enter')
      await input.fill('npm test')
      assert.equal(await get('[data-run]').count(),0)
      await runs(0)
      if (ux) {
        await act('Compare folders')
        assert(await focused('[data-alternate]'))
        assert.match(await get('.wp-diff').innerText(),/Directory changed/)
        await act('Review command')
        await act('Use Atlas')
        await folder('atlas')
        assert.equal(await get('[data-run]').count(),0)
        assert.match(await get('.wp-diff').innerText(),/Same directory/)
        await act('Use Shore')
        await folder('shore')
        await act('Use Atlas')
        await act('Review command')
        assert.match(await get('.wp-review').innerText(),/atlas \$ npm test/)
      }
      await act('Simulate missing Atlas folder')
      assert.equal(await get('[data-run]').count(),0)
      assert.match(await get('.wp-current p[role=alert]').innerText(),/Atlas is unavailable/)
      await folder('shore')
      await runs(0)
      if (ux) assert(await get('[data-switch]').isDisabled())
      await input.fill('npm run lint')
      await act('Session details')
      await page.keyboard.press('Escape')
      assert.equal(await input.inputValue(),'npm run lint')
      if (ux&&gallery) {
        await page.click('#before')
        assert.equal(await input.inputValue(),'npm run lint')
        await page.click('#after')
        assert(await get('[data-switch]').isDisabled())
      }
      await act('Review command')
      assert.match(await get('.wp-review').innerText(),/shore \$ npm run lint/)
      if (width===390&&!gallery) for (const w of [601,600,390]) {
        await page.setViewportSize({width:w,height:785})
        await fits()
      }
      await fits()
      await act('Run simulation')
      assert(await focused('#wp-line'))
      await runs(1)
      assert.match(await get('.wp-last').innerText(),/No lint errors/)
      assert.equal(await get('[data-run]').count(),0)
      await act('Restore Atlas folder')
      await folder('shore')
      if (ux) {
        await page.keyboard.press('Escape')
        assert(await focused('[data-alternate]'))
        assert.equal(await get('.wp-diff').count(),0)
        await act('Compare folders')
        await act('Hide folder diff')
      }
      await act('Clear prompt')
      await act('Recall command')
      assert.equal(await input.inputValue(),'npm test')
      await runs(1)
      await input.press('Enter')
      await runs(1)
      await get('[data-run]').press('Enter')
      await runs(2)
      assert.match(await get('.wp-last').innerText(),/17 passed · 1 failed/)
      assert.match(await get('.wp-last').innerText(),/shore/)
      await act('Clear prompt')
      await runs(2)
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

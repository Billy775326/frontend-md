import assert from 'node:assert/strict'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280, 390, 320]) {
    const touch = width < 800
    const page = await browser.newPage({
      offline:true, locale:'zh-CN', hasTouch:touch, viewport:{width,height:795},
    })
    page.setDefaultTimeout(5000)
    page.on('pageerror', e => errors.push(e.message))
    page.on('request', req => {
      if (/^https?:/.test(req.url())) errors.push(req.url())
    })
    const root = page.locator('.bb-review')
    const get = selector => root.locator(selector)
    const hit = async locator => touch ? locator.tap() : locator.click()
    const act = name => hit(root.getByRole('button', {name, exact:true}))
    const focus = selector => get(selector).evaluate(el=>el===document.activeElement)
    const fits = async () => {
      assert(await root.evaluate(el =>
        document.documentElement.scrollWidth <= innerWidth &&
        [el, ...el.querySelectorAll('button,code,dialog,.bb-file,.bb-line,.bb-path')].every(node =>
          !node.clientWidth || node.scrollWidth <= node.clientWidth + 1)), 'Overflow at '+width)
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const file = gallery ? '../examples/gallery/index.html#bitbucket' :
        '../dist/bitbucket_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(file,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      assert.match(await get('.bb-result').innerText(), /Approved · Revision 7/)
      await act('Change details')
      if (gallery) {
        if (ux) {
          await hit(page.locator('[data-expand]'))
          await hit(page.locator('[data-expand]'))
        }
        for (const i of [0,1,2]) await hit(page.locator('[data-entry="'+i+'"]'))
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        await hit(page.getByRole('button',{name:'Back to review'}))
        await act('Change details')
        await page.keyboard.press('Escape')
      }
      assert(await focus('[data-view]'))
      if (ux) {
        await get('[data-alternate]').press('Enter')
        assert.match(await root.innerText(), /No change/)
        await page.keyboard.press('Escape')
        assert(await focus('[data-alternate]'))
      }
      await act('Load new revision')
      assert(await focus('.bb-code'))
      assert.match(await get('.bb-result').innerText(), /Approval required · Revision 8/)
      assert.equal(await get('[data-approve]').count(),0)
      assert.match(await get('.bb-cut').innerText(), /timeoutSeconds: 30/)
      assert.match(await get('.bb-add').innerText(), /timeoutSeconds: 90/)
      if (ux) {
        assert.match(await get('.bb-budget').innerText(), /30 s too early/)
        await act('Compare approved value')
        assert.match(await get('.bb-cut').innerText(), /timeoutSeconds: 45/)
        assert.match(await get('.bb-base').innerText(), /\+45 s/)
      }
      await act('Compare revision 7')
      assert.match(await get('.bb-alert').innerText(), /Read only.*8 \(90 s\)/)
      assert.equal(await get('[data-request],[data-approve]').count(),0)
      await fits()
      await act('Return to revision 8')
      if (ux) await act('Close comparison')
      await hit(get('[data-thread]'))
      assert.match(await get('.bb-comments').innerText(), /60 seconds/)
      await page.keyboard.press('Escape')
      assert(await focus('[data-thread]'))
      await act('Request shorter timeout')
      assert.match(await get('.bb-comments').innerText(), /Please lower/)
      assert.equal(await get('[data-request]').count(),0)
      await act('Load revision 9')
      await hit(get('[data-thread]'))
      assert.match(await get('.bb-comments').innerText(), /Reduced to 50 seconds/)
      await hit(get('[data-thread]'))
      if (ux) assert.match(await get('.bb-budget').innerText(), /10 s before/)
      await act('Approve revision 9')
      assert(await focus('[data-cancel]'))
      await page.keyboard.press('Escape')
      assert(await focus('[data-approve]'))
      await act('Approve revision 9')
      await act('Cancel')
      assert.match(await get('.bb-result').innerText(), /Approval required · Revision 9/)
      await act('Approve revision 9')
      await act('Confirm approval')
      assert.match(await get('.bb-result').innerText(), /You approved af01b93 for main/)
      await act('Withdraw approval')
      if (ux) {
        await act('Compare approved value')
        assert.match(await get('.bb-base').innerText(), /[+]5 s/)
      }
      await act('Approve revision 9')
      await fits()
      if (!gallery && width === 390) {
        for (const w of [741,740,491,490,568]) {
          await page.setViewportSize({width:w,height:320})
          await fits()
        }
      }
      await act('Simulate a new push')
      await page.setViewportSize({width,height:795})
      assert.equal(await get('dialog[open]').count(),0)
      assert.match(await get('[role=alert]').innerText(), /replaced before approval/)
      assert.match(await get('.bb-result').innerText(), /Approval required · Revision 10/)
      if (ux) {
        assert.match(await get('.bb-base').innerText(), /[+]10 s/)
        assert.match(await get('.bb-budget').innerText(), /5 s before/)
      }
      assert(await focus('.bb-code'))
      if (gallery) {
        await page.click(ux?'#before':'#after')
        await page.click(ux?'#after':'#before')
        assert.match(await get('.bb-add').innerText(), /timeoutSeconds: 55/)
      }
      await act('Approve revision 10')
      assert.match(await get('dialog').innerText(), /b1695d4 → main · Timeout 55 s/)
      assert.equal(await get('[data-push]').count(),0)
      await act('Confirm approval')
      assert.match(await get('.bb-result').innerText(), /You approved b1695d4 for main/)
      assert(await focus('.bb-result'))
      assert.equal(await get('[role=alert]').count(),0)
      await act('Withdraw approval')
      assert(await focus('[data-approve]'))
      await fits()
      await page.reload()
      assert.match(await get('.bb-result').innerText(), /Approved · Revision 7/)
      console.log(width, gallery?'gallery':'offline', ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
try {
  for (const width of [1280,390,320]) {
    const touch = width<700
    const page = await browser.newPage({offline:true,hasTouch:touch,viewport:{width,height:785}})
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror',error=>errors.push(error.message))
    page.on('request',request=>{if (/^https?:/.test(request.url())) errors.push(request.url())})
    const hit = element=>touch?element.tap():element.click()
    const button = name=>page.getByRole('button',{name,exact:true})
    const act = name=>hit(button(name))
    const focus = async name=>assert(await button(name).evaluate(el=>el===document.activeElement),name)
    const fits = async ()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    for (const ux of [false,true]) {
      await page.goto(new URL('../dist/anthropic_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
      assert.equal(await page.locator('[data-alternate]').count(),ux?1:0)
      await act('Study notes')
      assert.deepEqual(await page.locator('dialog dt').allTextContents(),['Method','Participants','Limitations'])
      await act('Return to article')
      await focus('Study notes')
      await act('Evidence [1]')
      await act('Return to finding 01')
      await focus('Evidence [1]')
      await act('Evidence [2]')
      assert.match(await page.getByRole('alert').innerText(),/Your place is saved/)
      await act('Retry note')
      await page.keyboard.press('Escape')
      await focus('Evidence [2]')
      if (ux) {
        await act('Check phone evidence')
        await act('Cite limitation')
        await act('Return to summary')
        await focus('Cite limitation')
        await act('Show desktop result')
        await act('Cite finding 03')
        await page.keyboard.press('Escape')
        await focus('Cite finding 03')
      }
      await button('Evidence [3]').press('Enter')
      assert.equal(await page.locator('.finding .citation').count(),ux?1:0)
      await act('Phone')
      await act('Add to brief')
      await act('View saved note')
      const verifyDownload = async pattern=>{
        const [download] = await Promise.all([page.waitForEvent('download'),hit(saved.getByRole('link'))])
        const contents = await readFile(await download.path(),'utf8')
        assert.match(contents,pattern)
        assert.match(contents,/Reading study 03, Appendix C/)
        await download.delete()
      }
      await act('Desktop')
      const saved = page.locator('.brief-note')
      assert.match(await saved.innerText(),/no phone readers/)
      await verifyDownload(/no phone readers/)
      await act('Replace brief note')
      assert.match(await saved.innerText(),/8 of 12/)
      if (ux) {
        await act('Undo replacement')
        await act('Remove note')
        await act('Undo removal')
        assert.match(await saved.innerText(),/no phone readers/)
      }
      await verifyDownload(ux?/no phone readers/:/8 of 12/)
      await fits()
      await act('Return to finding 03')
      await focus('Evidence [3]')
      await act('Remove note')
      await focus('Evidence [3]')
      assert.equal(await saved.count(),0)
      await fits()
      assert.deepEqual(errors,[])
      console.log('anthropic',width,'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
} finally {
  await releaseBrowser(browser)
}

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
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
    const root = page.locator('.rt-mapping')
    const get = selector=>root.locator(selector)
    const hit = item=>touch?item.tap():item.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focused = selector=>get(selector).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>
      document.documentElement.scrollWidth<=innerWidth &&
      [el,...el.querySelectorAll('button,a,code,[role=cell],[role=rowheader],.rt-table')].every(node=>
        !node.clientWidth||node.scrollWidth<=node.clientWidth+1)), 'overflow at '+page.viewportSize().width)
    const customers = async ()=>get('[role=rowheader]').evaluateAll(cells=>cells.map(cell=>cell.textContent))
    const cities = async ()=>get('[data-label=City] strong').allInnerTexts()
    const download = async (source,onBlank=null)=>{
      const [file] = await Promise.all([page.waitForEvent('download'),hit(root.getByRole('link',{name:'Download mapping'}))])
      assert.equal(file.suggestedFilename(),'city-binding.json')
      assert.deepEqual(JSON.parse(readFileSync(await file.path(),'utf8')),{table:'accounts',column:'City',source,onBlank})
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      const path = gallery?'../examples/gallery/index.html#retool':'../dist/retool_design'+(ux?'_ux':'')+'.html'
      await page.goto(new URL(path,import.meta.url).href)
      if (gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await fits()
      await act('Schema')
      if (gallery) {
        if (ux) for (const open of [true,false]) {
          await hit(page.locator('[data-expand]'))
          assert.equal(await page.locator('[data-expand]').getAttribute('aria-expanded'),String(open))
        }
        for (const [i,name] of ['Customer','Home address','Billing address'].entries()) {
          await hit(page.locator('[data-entry="'+i+'"]'))
          assert.equal(await page.locator('.reader h3').innerText(),name)
        }
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        assert.match(await page.locator('#brief').innerText(),/latest invoice/)
        await hit(page.getByRole('button',{name:'Back to mapping'}))
        await act('Schema')
        await page.keyboard.press('Escape')
      }
      assert(await focused('[data-view]'))
      assert.deepEqual(await customers(),['Lina A-014','Arun A-029'])
      assert.deepEqual(await cities(),['Paris','Milan'])
      await download('home.city')
      await act('Billing city')
      assert.deepEqual(await customers(),['Lina A-014','Arun A-029'])
      assert.deepEqual(await cities(),['Lyon','Rome'])
      assert.equal(await get('code').innerText(),'accounts.billing.city')
      await download('billing.city')
      if (ux) {
        await act('Compare city fields')
        assert(await focused('[data-alternate]'))
        assert.deepEqual(await get('[data-label="Home → Billing"]').allTextContents(),['Paris → Lyon','Milan → Rome'])
        await act('Show mapped table')
        await get('[data-alternate]').press('Enter')
        assert.match(await get('[role=status]').innerText(),/2 changed · 0 source writes/)
      }
      await act('Include same and blank cities')
      assert.deepEqual(await cities(),['Lyon','Rome','Nice','No billing city'])
      await act('Reverse order')
      assert.deepEqual(await customers(),['Sam A-048','Cam A-035','Arun A-029','Lina A-014'])
      assert.deepEqual(await cities(),['No billing city','Nice','Rome','Lyon'])
      if (ux) {
        assert.match(await get('[role=status]').innerText(),/2 changed · 1 unchanged · 1 blank/)
        await act('Use home for blanks')
        assert.deepEqual(await cities(),['Oslo','Nice','Rome','Lyon'])
        assert.match(await get('[role=status]').innerText(),/1 home fallback/)
        await download('billing.city','home.city')
        if (gallery) {
          await page.click('#before')
          assert.deepEqual(await cities(),['No billing city','Nice','Rome','Lyon'])
          await page.click('#after')
          assert.deepEqual(await cities(),['Oslo','Nice','Rome','Lyon'])
        }
      }
      await fits()
      await act('Simulate missing billing field')
      assert(await focused('[data-missing]'))
      assert(await get('[data-source="1"]').isDisabled())
      assert.equal(await get('[data-source="1"]').getAttribute('aria-pressed'),'true')
      assert.deepEqual(await cities(),Array(4).fill('Source unavailable'))
      assert.equal(await get('[data-fallback],a[download]').count(),0)
      assert.match(await get('[role=alert]').innerText(),/Restore/)
      assert.doesNotMatch(await get('.rt-table').innerText(),/Lyon|Rome/)
      if (!gallery && width===390) for (const w of [896,895,571,570,390]) {
        await page.setViewportSize({width:w,height:785})
        await fits()
      }
      await fits()
      await act('Restore billing field')
      assert(await focused('[data-source="1"]'))
      assert.deepEqual(await cities(),[ux?'Oslo':'No billing city','Nice','Rome','Lyon'])
      if (ux) await hit(get('[data-fallback]'))
      await download('billing.city')
      await act('Simulate missing billing field')
      await act('Home city')
      assert.deepEqual(await cities(),['Oslo','Nice','Milan','Paris'])
      await download('home.city')
      await act('Restore billing field')
      assert(await focused('[data-source="0"]'))
      assert.deepEqual(await cities(),['Oslo','Nice','Milan','Paris'])
      await act('Original order')
      await act('Use original two rows')
      if (ux) {
        await page.keyboard.press('Escape')
        assert(await focused('[data-alternate]'))
        assert.equal(await get('[role=columnheader]').count(),2)
      }
      assert.deepEqual(await customers(),['Lina A-014','Arun A-029'])
      assert.deepEqual(await cities(),['Paris','Milan'])
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

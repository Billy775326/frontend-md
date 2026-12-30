import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
async function check(width,ux) {
  const touch = width<800
  const page = await browser.newPage({viewport:{width,height:840},hasTouch:touch,locale:'zh-CN',offline:true})
  page.setDefaultTimeout(5000)
  page.on('pageerror', err=>errors.push(err.message))
  page.on('request',req=>{ if (/^https?:/.test(req.url())) errors.push(req.url()) })
  const loc = s=>page.locator(s)
  const act = s=>touch?loc(s).tap():loc(s).click()
  const focus = s=>loc(s).evaluate(n=>n===document.activeElement)
  const text = s=>loc(s).innerText()
  const picker = '[data-picker]'
  const options = '#ms-options'
  const current = '#ms-current'
  const confirm = '.ms-confirm input'
  const hosted = '[data-path="0"]'
  const local = '[data-path="1"]'
  const more = '[data-alternate]'
  const review = '[data-review]'
  const choice = i=>'[data-option-site="'+i+'"]'
  const fits = async ()=>{
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      [...document.querySelectorAll('dialog[open],.ms-setup,#ms-options')].every(n=>n.scrollWidth<=n.clientWidth+1)))
  }
  const open = async ()=>{
    await act(picker)
    assert.equal(await loc(picker).getAttribute('aria-expanded'),'true')
    assert(await loc(options).evaluate(n=>{
      const r=n.getBoundingClientRect()
      return r.left>=0 && r.right<=innerWidth+1 && r.top>=-1 && r.bottom<=innerHeight+1
    }), 'Menu outside viewport at '+width)
    await fits()
  }
  const choose = async i=>{
    await open()
    await act(choice(i))
    assert(await focus(picker))
    assert(await loc(options).isHidden())
  }
  const download = async kind=>{
    await act(review)
    assert(await loc('.ms-pilot dialog').isVisible())
    await fits()
    const fileEvent = page.waitForEvent('download')
    await act('a[download]')
    const file = await fileEvent
    assert.equal(file.suggestedFilename(),'support-'+kind+'.json')
    const result = JSON.parse(readFileSync(await file.path(),'utf8'))
    await act('[data-back]')
    assert(await focus(review))
    await act(review)
    await page.keyboard.press('Escape')
    assert(await focus(review))
    return result
  }
  await page.goto(new URL('../dist/mistral.ai_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await fits()
  await act('button[data-view]')
  assert.match(await text('#brief'),/support team/)
  await page.keyboard.press('Escape')
  assert(await focus('button[data-view]'))
  await act('button[data-view]')
  await act('#brief button')
  assert(await loc(confirm).isDisabled())
  await act(review)
  assert.match(await text('.ms-feedback'),/Choose region/)
  assert(await focus(picker))
  await open()
  await page.keyboard.press('End')
  assert(await focus(choice(2)))
  await page.keyboard.press('Escape')
  assert.equal(await text(current),'Choose a region')
  assert(await focus(picker))
  await open()
  if (touch) await page.touchscreen.tap(5,300)
  else await page.mouse.click(5,300)
  assert(await loc(options).isHidden())
  await choose(2)
  await act(confirm)
  await act(review)
  assert.match(await text('.ms-feedback'),/Outside EU/)
  assert(await loc('.ms-pilot dialog').isHidden())
  if (ux) {
    await act('[data-fix]')
    assert.equal(await text(current),'Paris')
    assert(!await loc(confirm).isChecked())
    await act('[data-undo]')
    assert.equal(await text(current),'Montréal')
    assert(await loc(confirm).isChecked())
    await act(more)
    assert.match(await text('#ms-steps'),/Select region/)
  }
  await choose(0)
  assert(!await loc(confirm).isChecked())
  await loc(picker).press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  assert(await focus(choice(1)))
  assert.equal(await loc(choice(0)).getAttribute('aria-pressed'),'true')
  await page.keyboard.press('Enter')
  assert.equal(await text(current),'Frankfurt')
  await act(confirm)
  assert.deepEqual(await download('hosted'),{path:'Hosted',region:'Frankfurt',workspace:'Support lab',hardware:'Provider'})
  await act(local)
  assert.doesNotMatch(await text('.ms-pilot'),/Frankfurt|Support lab|API access|Select region/)
  assert(!await loc(confirm).isChecked())
  if (ux) {
    assert.match(await text('#ms-steps'),/16 GB RAM/)
    await act(more)
    assert(await loc('#ms-steps').isHidden())
    assert.match(await text('.ms-report'),/4 GB short/)
    assert.equal(await loc('.ms-gauge i').first().evaluate(n=>n.style.width),'75%')
  }
  await act(confirm)
  await act(review)
  assert.match(await text('.ms-feedback'),/4 GB short/)
  assert(await loc('.ms-pilot dialog').isHidden())
  await act(hosted)
  assert(await loc(confirm).isChecked())
  assert.equal(await text(current),'Frankfurt')
  assert.doesNotMatch(await text('.ms-pilot'),/Lab 01|Maintenance|Free disk/)
  await act(local)
  assert(await loc(confirm).isChecked())
  await choose(2)
  assert(!await loc(confirm).isChecked())
  await act(review)
  assert.match(await text('.ms-feedback'),/2 GB short.*Unsupported/)
  if (ux) {
    await act('[data-fix]')
    assert.equal(await text(current),'Lab 02')
    await act('[data-undo]')
    assert.equal(await text(current),'Archive')
    await act('[data-fix]')
  } else await choose(1)
  await act(review)
  assert(await focus(confirm))
  await loc(confirm).press('Space')
  if (ux) assert.match(await text('.ms-report'),/4 of 4 met/)
  assert.deepEqual(await download('local'),{path:'Self-managed',host:'Lab 02',memoryGB:32,freeDiskGB:18,maintenance:'Support team'})
  for (const w of [559,560,799,800,1023,1024]) {
    await page.setViewportSize({width:w,height:490})
    await loc(picker).evaluate(el=>el.scrollIntoView({block:'center'}))
    await open()
    await page.keyboard.press('Home')
    await page.keyboard.press('Escape')
    assert.equal(await text(current),'Lab 02')
  }
  await page.reload()
  assert(await loc(confirm).isDisabled())
  await page.close()
  console.log('Mistral AI',width,ux?'UX':'DESIGN','passed')
}
async function galleryCheck() {
  const page = await browser.newPage({offline:true})
  page.on('pageerror',err=>errors.push(err.message))
  await page.goto(new URL('../examples/gallery/index.html#mistral.ai',import.meta.url).href)
  await page.click('#result')
  for (const width of [1280,390]) {
    await page.setViewportSize({width,height:900})
    for (const mode of ['#before','#after']) {
      await page.locator(mode).dispatchEvent('click')
      assert(await page.locator('#scene').evaluate(scene=>
        scene.querySelector('.ms-hero').clientWidth===scene.clientWidth), 'The gallery must preserve the full-width landscape')
      await page.click('[data-path="1"]')
      await page.click('[data-picker]')
      await page.click('[data-option-site="1"]')
      await page.click('[data-view=info]')
      await page.keyboard.press('Escape')
      assert.equal(await page.locator('#ms-current').innerText(),'Lab 02')
      await page.locator('#reset').dispatchEvent('click')
    }
  }
  await page.close()
}
try {
  await galleryCheck()
  for (const width of [1280,390,320]) for (const ux of [false,true]) await check(width,ux)
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

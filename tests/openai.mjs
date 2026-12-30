import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import assert from 'node:assert/strict'

const browser = await acquireBrowser()
const errors = []
async function exercise(width,ux) {
  const touch = width < 600
  const page = await browser.newPage({viewport:{width,height:760},locale:'zh-CN',hasTouch:touch,offline:true})
  page.setDefaultTimeout(4000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
  const get = s=>page.locator(s)
  const act = s=>touch?get(s).tap():get(s).click()
  const year = v=>'[data-year="'+v+'"]'
  const subject = v=>'[data-subject="'+v+'"]'
  const format = n=>'[data-format="'+n+'"]'
  const read = key=>'[data-read="'+key+'"]'
  const selected = async s=>assert.equal(await get(s).getAttribute('aria-pressed'),'true',s)
  const focused = async s=>{
    await get(s).waitFor()
    assert(await get(s).evaluate(n=>document.activeElement===n && n.getBoundingClientRect().bottom<=innerHeight+1 &&
      n.getBoundingClientRect().top>=-1),'Expected visible focus on '+s)
  }
  const fit = async ()=>{
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      [...document.querySelectorAll('.oa-controls, .oa-card, .oa-paper, .oa-copy')].every(n=>n.scrollWidth<=n.clientWidth+1)),
      'Overflow in '+page.viewportSize().width)
  }
  const status = async expected=>{
    await get('.oa-count').waitFor()
    assert.match(await get('.oa-count').innerText(),expected)
    await fit()
  }
  await page.goto(new URL('../dist/openai_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await status(/3 publications · 2025/)
  await act('[data-view]')
  assert(await get('dialog').isVisible())
  await page.keyboard.press('Escape')
  await focused('[data-view]')
  await act('[data-view]')
  await act('dialog button')
  await act(format(1))
  await status(/1 report · 2025/)
  await act(read('water'))
  await focused('[data-return]')
  await act('summary')
  assert.match(await get('details').innerText(),/weekly ledgers/)
  await act('summary')
  assert(!(await get('details').evaluate(n=>n.open)))
  await act('[data-return]')
  await focused(read('water'))
  await selected(format(1))
  await act(format(0))
  // Exercise every publication, including a change of layout during reading.
  for (const [edition,keys] of [[2025,['water','seasons','banks']],[2024,['heat','rain','tide']]]) {
    await act(year(edition))
    for(const key of keys) {
      const origin = read(key)
      await get(origin).scrollIntoViewIfNeeded()
      const top = (await get(origin).boundingBox()).y
      await act(origin)
      await fit()
      assert((await get('.oa-copy p').first().innerText()).length>80)
      await act('summary')
      assert(await get('details p').isVisible())
      if (key==='banks') await page.setViewportSize({width:touch?1050:320,height:650})
      await fit()
      await page.keyboard.press('Escape')
      await focused(origin)
      await selected(year(edition))
      if (key==='banks') await page.setViewportSize({width,height:760})
      else if (ux) assert(Math.abs((await get(origin).boundingBox()).y-top)<3,'Lost reading position for '+key)
    }
  }
  if (ux) {
    await act('[data-shelf]')
    await status(/0 publications/)
    await act('[data-recover]')
    await selected(year(2024))
    await act(format(1))
    await act(subject('Water'))
    await status(/1 report · 2024 · Water/)
    await get(read('rain')).press('Enter')
    await act('[data-save]')
    await selected('[data-save]')
    await page.goBack()
    await focused(read('rain'))
    await selected(subject('Water'))
    await selected(year(2024))
    await selected(format(1))
    await page.goForward()
    await focused('[data-return]')
    await selected('[data-save]')
    await act('[data-return]')
    await focused(read('rain'))
    await act(year(2025))
    await act(subject('Climate'))
    await status(/0 reports/)
    await act('[data-recover]')
    await status(/1 publication · 2025 · Climate/)
    await selected(format(0))
    await selected(subject('Climate'))
    await act(subject(''))
    for (const key of ['water','seasons']) {
      await act(read(key))
      await act('[data-save]')
      await act('[data-return]')
      await focused(read(key))
    }
    await act('[data-shelf]')
    await status(/3 publications/)
    for(const [key,next] of [['seasons','water'],['water','rain'],['rain',null]]) {
      await act(read(key))
      await act('[data-save]')
      assert.equal(await get('[data-save]').getAttribute('aria-pressed'),'false')
      await act('[data-return]')
      await focused(next?read(next):'[data-recover]')
      if (next) await status(/closest date/)
    }
    await act('[data-shelf]')
    await focused('[data-shelf]')
    await status(/3 publications · 2025/)
    await act(year(2024))
    await act(format(1))
    for(const size of [540,541,800,801,320]) {
      await page.setViewportSize({width:size,height:430})
      await status(/2 reports/)
      await act(read('rain'))
      await act('summary')
      await fit()
      await act('[data-return]')
      await focused(read('rain'))
    }
  }
  await page.close()
  console.log('OpenAI',width,ux?'UX':'DESIGN','passed')
}
async function galleryReader(width) {
  const page = await browser.newPage({viewport:{width,height:650},hasTouch:width<600,offline:true})
  try {
    await page.goto(new URL('../examples/gallery/index.html#openai',import.meta.url).href)
    const activate = selector=>width<600?page.tap(selector):page.click(selector)
    await activate('[data-read=water]')
    await activate('summary')
    await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
    const hit = await page.locator('[data-return]').evaluate(button=>{
      const rect = button.getBoundingClientRect()
      return document.elementFromPoint(rect.left+20,rect.top+10)===button
    })
    assert(hit,'Gallery header covers the return control at '+width)
    await activate('[data-return]')
    assert(await page.locator('[data-read=water]').evaluate(n=>n===document.activeElement))
    console.log('OpenAI',width,'gallery reader passed')
  } finally {await page.close()}
}
try {
  for(const width of [1280,390,320]) await galleryReader(width)
  for(const width of [1280,390,320]) for(const ux of [false,true]) await exercise(width,ux)
  assert.deepEqual(errors,[])
} finally {await releaseBrowser(browser)}

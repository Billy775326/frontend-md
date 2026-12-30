import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const browser = await acquireBrowser()
const errors = []
async function exercise(width,ux) {
  const touch = width<768
  const page = await browser.newPage({viewport:{width,height:780},hasTouch:touch,offline:true,locale:'zh-CN'})
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push(r.url())})
  const get = s=>page.locator(s)
  const act = s=>touch?get(s).tap():get(s).click()
  const focused = async s=>assert(await get(s).evaluate(n=>document.activeElement===n &&
    n.getBoundingClientRect().top>=-1 && n.getBoundingClientRect().bottom<=innerHeight+1),'Focus '+s)
  const cite = n=>'[data-cite="'+n+'"]'
  const note = n=>'[data-note="'+n+'"]'
  const jump = name=>'[data-jump='+name+']'
  const evidence = n=>'#px-source-'+n
  const selected = async (n,open)=>{
    assert.equal(await get(cite(n)).getAttribute('aria-expanded'),String(open))
    assert.equal(await get(evidence(n)).isVisible(),open)
    assert.equal(await page.locator('.px-claim').nth(n).locator('mark').isVisible(),open && ux)
  }
  const fit = async ()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
    [...document.querySelectorAll('.px-rail,.px-excerpt,.px-reading,.brandbar')].every(n=>n.scrollWidth<=n.clientWidth+1)),
    'Overflow '+page.viewportSize().width)
  const rail = '[data-rail]'
  await page.goto(new URL('../dist/perplexity_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await fit()
  await act('[data-view]')
  assert.match(await get('dialog').innerText(),/Pigments/)
  await page.keyboard.press('Escape')
  await focused('[data-view]')
  await act('[data-view]')
  await act('dialog button')
  await act(jump('question'))
  await focused('[data-section=question]')
  await act(jump('sources'))
  await focused(cite(0))
  await act(cite(1))
  await selected(1,true)
  await focused(cite(1))
  assert.match(await get(evidence(1)).innerText(),/Carotenoids/)
  if (ux) {
    await act(note(1))
    assert.equal(await get(note(1)).getAttribute('aria-pressed'),'true')
  }
  await get(cite(0)).press('Enter')
  await selected(0,true)
  await selected(1,true)
  await fit()
  await page.keyboard.press('Escape')
  await selected(0,false)
  await selected(1,true)
  await focused(cite(0))
  if (!touch) {
    const origin = await get(rail).boundingBox()
    await act(rail)
    await focused(rail)
    assert.equal(await get(rail).getAttribute('aria-expanded'),'false')
    assert(await get('#px-rail').isHidden())
    assert.equal((await get(rail).boundingBox()).x,origin.x)
    await page.setViewportSize({width:768,height:560})
    assert(await get(rail).isHidden())
    assert(await get('#px-rail').isVisible())
    await fit()
    await page.setViewportSize({width:769,height:560})
    assert(await get('#px-rail').isHidden())
    await get(rail).press('Enter')
    await focused(rail)
    assert(await get('#px-rail').isVisible())
    await page.setViewportSize({width,height:780})
  } else {
    assert(await get(rail).isHidden())
    assert(await get('#px-rail').isVisible())
  }
  await selected(1,true)
  await act(cite(1))
  await selected(1,false)
  await focused(cite(1))
  await act(cite(2))
  await selected(2,true)
  assert.match(await get(evidence(2)).innerText(),/Original note unavailable/)
  assert.equal(await get(note(2)).count(),0)
  await act('[data-cache]')
  assert.match(await get(evidence(2)).innerText(),/Saved copy/)
  await focused(ux?note(2):cite(2))
  await fit()
  if (ux) await act(note(2))
  await act(cite(2))
  await focused(cite(2))
  await act(cite(0))
  if (ux) {
    await act(note(0))
    await act(jump('notebook'))
    await focused('[data-section=notebook]')
    assert.equal(await get('.px-entry').count(),3)
    const save = page.waitForEvent('download')
    await act('[download]')
    const file = await save
    assert.equal(file.suggestedFilename(),'autumn-notes.txt')
    const data = readFileSync(await file.path(),'utf8')
    assert.match(data,/Forest calendar[^]*Carotenoids[^]*Field handbook[^]*School garden[^]*Saved copy/)
    for (const n of [2,0,1]) {
      await act('[data-locate="'+n+'"]')
      await focused(cite(n))
      await selected(n,true)
      await act(note(n))
      await focused(note(n))
      await page.keyboard.press('Escape')
      await focused(cite(n))
      await selected(n,false)
    }
    assert.equal(await get('[download]').count(),0)
    assert.equal(await get('.px-entry').count(),0)
    assert.match(await get('.px-notes').innerText(),/Open a citation/)
  } else {
    assert.equal(await get('.px-notes').count(),0)
    await act(cite(0))
  }
  for (const size of [379,380,768,769]) {
    await page.setViewportSize({width:size,height:460})
    await act(cite(1))
    await selected(1,true)
    await fit()
    await get(cite(1)).press('Escape')
    await focused(cite(1))
  }
  await page.close()
  console.log('Perplexity',width,ux?'UX':'DESIGN','passed')
}
try {
  for (const width of [1280,390,320]) for (const ux of [false,true]) await exercise(width,ux)
  assert.deepEqual(errors,[])
} finally {await releaseBrowser(browser)}

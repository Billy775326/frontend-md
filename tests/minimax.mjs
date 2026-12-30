import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'

const browser = await acquireBrowser()
const errors = []
async function verify(width,ux) {
  const touch = width < 768
  const page = await browser.newPage({ viewport:{ width,height:840 }, offline:true, hasTouch:touch, locale:'zh-CN' })
  page.setDefaultTimeout(5000)
  page.on('pageerror', error=>errors.push(error.message))
  page.on('request', req=>{ if (/^https?:/.test(req.url())) errors.push(req.url()) })
  const find = selector=>page.locator(selector)
  const use = locator=>touch ? locator.tap() : locator.click()
  const act = selector=>use(find(selector))
  const button = name=>use(page.getByRole('button',{name,exact:true}))
  const focused = selector=>find(selector).evaluate(node=>document.activeElement===node)
  const text = selector=>find(selector).innerText()
  const fits = async ()=>{
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      [...document.querySelectorAll('dialog[open],.mx-matrix,.mx-timing')].every(n=>n.scrollWidth<=n.clientWidth+1)))
  }
  const edit = '[data-edit]'
  const duration = '[data-duration]'
  const close = '[data-close]'
  const seconds = 'input[name=seconds]'
  const submit = 'button[type=submit]'
  const trial = i=>'[data-trial="'+i+'"]'
  const family = i=>'[data-family="'+i+'"]'
  const plan = '[data-plan]'
  const save = async name=>{
    const download = page.waitForEvent('download')
    await act('a[download]')
    const file = await download
    assert.equal(file.suggestedFilename(),'aurora-trial.json')
    const data = JSON.parse(readFileSync(await file.path(),'utf8'))
    assert.equal(data.model,name)
    return data
  }
  await page.goto(new URL('../dist/minimax_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
  await fits()
  await act('[data-view]')
  assert.match(await text('#brief'),/twelve seconds/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-view]'))
  await act('[data-view]')
  await act('#brief button')
  await act(plan)
  assert.match(await text('dialog[open]'),/No trial saved/)
  await act(close)
  await act(trial(1))
  await find(seconds).fill('9')
  await act(submit)
  assert(await focused(seconds))
  assert.match(await text('.mx-error'),/1 to 8/)
  await act(close)
  assert(await focused(trial(1)))
  if (ux) {
    await act('[data-alternate]')
    assert.match(await text('.mx-timing'),/4 s short/)
    assert(await find(trial(1)).isEnabled())
    await find('[data-alternate]').press('Enter')
    assert(await focused('[data-alternate]'))
  }
  await act(duration)
  assert.match(await text('.mx-matrix'),/Limit exceeded/)
  if (ux) {
    assert.match(await text('.mx-decision'),/Motion XL/)
    const tracks = await find('.mx-track').evaluateAll(nodes=>nodes.map(n=>[
      n.firstChild.offsetWidth/n.clientWidth,n.lastChild.offsetLeft/n.clientWidth,
    ]))
    for (const [i,[size,mark]] of tracks.entries()) {
      assert(Math.abs(size-[1,8/15][i])<.012)
      assert(Math.abs(mark-.8)<.012)
    }
    await button('Use 8 s')
    assert.match(await text('.mx-matrix'),/Exact fit/)
    assert(await find(trial(1)).isEnabled())
    await act('[data-undo]')
    assert.match(await text('.mx-matrix'),/4 s short/)
    await button('Hide timeline')
    assert(await find('.mx-timing').isHidden())
    await button('Show timeline')
    assert.match(await text('.mx-timing'),/3 s spare/)
  } else assert(await find(trial(1)).isDisabled())
  await act(edit)
  await fits()
  await button('MOV')
  await button('9:16')
  await find(seconds).fill('7')
  await page.keyboard.press('Escape')
  assert(await focused(edit))
  assert.match(await text('.mx-head'),/MP4 · 16:9 · 12 s/)
  await act(edit)
  await button('WebM')
  await button('9:16')
  for (const value of ['','0','1.5','31']) {
    await find(seconds).fill(value)
    await act(submit)
    assert.match(await text('.mx-error'),/1 to 30/)
    assert(await focused(seconds))
    assert.equal(await page.getByRole('button',{name:'WebM'}).getAttribute('aria-pressed'),'true')
  }
  await find(seconds).fill('12')
  await act(submit)
  await fits()
  assert.match(await text('.mx-matrix'),/WebM unverified/)
  assert.match(await text('.mx-matrix'),/WebM unsupported/)
  assert.match(await text('.mx-matrix'),/9:16 unsupported/)
  assert.equal(await find('[data-trial]:disabled').count(),2)
  if (ux) assert.match(await text('.mx-decision'),/No matching model/)
  await act(edit)
  await button('MOV')
  await find(seconds).fill('16')
  await act(submit)
  assert.match(await text('.mx-head'),/MOV · 9:16 · 16 s/)
  if (ux) {
    await button('Use 15 s')
    assert.match(await text('.mx-matrix'),/Exact fit/)
    await act('[data-undo]')
  }
  await act(duration)
  assert.match(await text('.mx-head'),/MOV · 9:16 · Any duration/)
  assert(await find(trial(1)).isDisabled())
  await act(edit)
  await button('MP4')
  await button('16:9')
  await find(seconds).fill('12')
  await act(submit)
  await act(edit)
  await act(close)
  await act(trial(0))
  await fits()
  await find('textarea').fill('  ')
  await act(submit)
  assert(await focused('textarea'))
  const direction = 'One orbit <no cuts> & hold.'
  await find('textarea').fill(direction)
  await act(submit)
  assert.equal(await text('.mx-direction'),direction)
  assert.deepEqual(await save('Motion XL'),{family:'Video',model:'Motion XL',format:'MP4',seconds:12,crop:'16:9',direction})
  await act(close)
  assert(await focused(trial(0)))
  await act(trial(0))
  assert.equal(await find('textarea').inputValue(),direction)
  await find('textarea').fill('Discard this edit')
  await page.keyboard.press('Escape')
  for (const [i,name] of ['Video','Text','Music','Speech'].entries()) {
    await act(family(i))
    assert.equal(await text('.mx-head h3'),name+' models')
    if (i) assert(await find(duration).isHidden())
    await act(trial(i===0?0:1))
    await act(close)
    await fits()
  }
  await act(family(0))
  assert.match(await text('.mx-head'),/MP4 · 16:9 · 12 s/)
  await act(plan)
  assert.match(await text('.mx-summary'),/Motion XL/)
  assert.equal(await text('.mx-direction'),direction)
  await act(close)
  await act(family(1))
  await act(trial(0))
  await button('Replace trial')
  const copy = await save('Script Pro')
  assert.equal(copy.family,'Text')
  assert(!('seconds' in copy || 'crop' in copy))
  await act(close)
  await act(family(0))
  for (const boundary of [374,375,767,768,1023,1024]) {
    await page.setViewportSize({width:boundary,height:620})
    await fits()
    await act(edit)
    await fits()
    await act(close)
  }
  await page.reload()
  await act(plan)
  assert.match(await text('dialog[open]'),/No trial saved/)
  await page.close()
  console.log('MiniMax',width,ux?'UX':'DESIGN','passed')
}
try {
  for (const width of [1280,390,320]) for (const ux of [false,true]) await verify(width,ux)
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

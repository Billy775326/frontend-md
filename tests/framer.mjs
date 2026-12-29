import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'framer', selector:'.fr-studio', controls:'button,.fr-controls,.fr-compare,.fr-row,.fr-head,.fr-spread,.fr-sheet,.fr-copy',
  guide:'Viewport notes',back:'Back to canvas',entries:['Desktop','Custom width','Content'],
},async ({page,get,act,hit,focused,fits,ux,width,gallery})=>{
  const input = get('[type=number]')
  const slider = get('[type=range]')
  const view = get('.fr-view')
  async function verify(px,actual=false) {
    const result = await view.evaluate(el=>{
      const sheet = el.querySelector('.fr-sheet')
      const copy = el.querySelector('.fr-copy').getBoundingClientRect()
      const art = el.querySelector('.fr-sunset').getBoundingClientRect()
      return {width:sheet.clientWidth, display:sheet.getBoundingClientRect().width,
        host:el.clientWidth, stacked:art.top>=copy.bottom, split:art.left>=copy.right-1}
    })
    assert.equal(result.width,px)
    assert.equal(result.stacked,px<640)
    assert.equal(result.split,px>=640)
    assert(Math.abs(result.display-(actual?px:Math.min(px,result.host)))<1)
    assert.equal(await get('[data-display]').innerText(),(actual?'Actual size':'Fit')+' · '+Math.round(result.display)+' px on screen')
    assert.equal(await slider.inputValue(),String(px))
    assert.equal(await get('.fr-head b').innerText(),'North')
    if (ux) {
      assert.equal(await get('[data-layout]').innerText(),(px<640?'Stacked':'Two columns')+' · Breakpoint 640 px')
      if (await get('#fr-ruler').isVisible()) {
        const delta = px===800?'':' · '+(px<800?'−':'+')+Math.abs(px-800)+' px'
        assert.equal(await get('[data-delta]').innerText(),px/8+'% of desktop'+delta)
      }
    }
    await fits()
  }
  await verify(800)
  await act('Set 624 px')
  await verify(624)
  await input.fill('712')
  await act('Apply width')
  await verify(712)
  if (ux) {
    await act('Compare to desktop')
    assert(await focused('[data-alternate]'))
    assert(await get('#fr-ruler').isVisible())
    await verify(712)
    for (const edge of [639,640]) {
      await act(edge+' px')
      await verify(edge)
      assert.equal(await get('[data-edge="'+edge+'"]').getAttribute('aria-pressed'),'true')
    }
    await act('Return to 712 px')
    assert(await focused('[type=number]'))
    await verify(712)
  }
  for (const value of ['','0','-2','630.5','239','1601']) {
    await input.fill(value)
    await input.press('Enter')
    assert.equal(await input.getAttribute('aria-invalid'),'true')
    assert.match(await get('#fr-error').innerText(),/still 712 px/)
    assert.equal(await input.inputValue(),value)
    await verify(712)
  }
  if (gallery) {
    await act('Viewport notes')
    await page.keyboard.press('Escape')
    assert.equal(await input.inputValue(),'1601')
    assert.equal(await input.getAttribute('aria-invalid'),'true')
  }
  await input.press('Escape')
  assert.equal(await input.inputValue(),'712')
  assert.equal(await get('#fr-error').innerText(),'')
  await input.fill('639')
  await input.press('Enter')
  for (const px of [639,640,641]) {
    if (px>639) await slider.press('ArrowRight')
    await verify(px)
  }
  await hit(slider)
  const moved = Number(await slider.inputValue())
  assert.notEqual(moved,641)
  await verify(moved)
  await slider.press('Home')
  await verify(240)
  await slider.press('End')
  await verify(1600)
  await act('Actual size')
  await verify(1600,true)
  await view.press('ArrowRight')
  await page.waitForFunction(()=>document.querySelector('.fr-view').scrollLeft>0)
  await act('Fit preview')
  await verify(1600)
  assert.equal(await view.evaluate(el=>el.scrollLeft),0)
  if (!gallery&&width===1280) {
    await page.setViewportSize({width:360,height:785})
    await page.waitForFunction(()=>document.querySelector('.fr-sheet').getBoundingClientRect().width<=360)
    await verify(1600)
    await page.setViewportSize({width,height:785})
    await page.waitForFunction(()=>document.querySelector('.fr-sheet').getBoundingClientRect().width>900)
    await verify(1600)
  }
  await act('Use 800 px')
  await verify(800)
  if (ux) {
    await get('[data-alternate]').press('Enter')
    assert.equal(await get('[data-alternate]').getAttribute('aria-expanded'),'false')
    assert(!await get('#fr-ruler').isVisible())
    assert(await focused('[data-alternate]'))
  }
})

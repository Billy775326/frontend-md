import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'mixpanel',selector:'.mp-funnel',controls:'button,.mp-result,.mp-picker,#mp-options,.mp-chart,.mp-losses',
  guide:'Funnel definition',back:'Back to funnel',entries:['Visits','Start','Completion'],
},async ({page,get,act,hit,focused,fits,ux,gallery,width})=>{
  const period = get('[data-period]')
  const options = get('#mp-options')
  async function menu(open) {
    assert.equal(await period.getAttribute('aria-expanded'),String(open))
    assert.equal(await options.isVisible(),open)
    if (open) {
      const box = await options.boundingBox()
      assert(box.x>=0&&box.x+box.width<=page.viewportSize().width+1)
      assert(box.y>=0&&box.y+box.height<=page.viewportSize().height+1)
      assert.equal(await get('[data-window][aria-pressed=true]').count(),1)
    }
    await fits()
  }
  async function totals(counts,rate) {
    assert.deepEqual(await get('.mp-stage b').allTextContents(),counts.map(String))
    assert.equal(await get('.mp-result strong').innerText(),rate)
    assert(!/NaN|Infinity/.test(await get('.mp-report').innerText()))
    await fits()
  }
  await totals([600,360,180],'30%')
  await hit(period)
  await menu(true)
  assert(await focused('[data-window="0"]'))
  await page.keyboard.press('ArrowDown')
  assert(await focused('[data-window="1"]'))
  await page.keyboard.press('Escape')
  await menu(false)
  assert(await focused('[data-period]'))
  await totals([600,360,180],'30%')
  await hit(period)
  await hit(get('h2'))
  await menu(false)
  await period.press('ArrowDown')
  await page.keyboard.press('Shift+Tab')
  await menu(false)
  await hit(period)
  await page.keyboard.press('End')
  await page.keyboard.press('Tab')
  await menu(false)
  if (ux) {
    await act('Show drop-offs')
    assert.match(await get('[data-loss="0"]').innerText(),/240 before start\s+40% of 600/)
    await hit(get('[data-loss="1"]'))
    assert.match(await get('.mp-explain').innerText(),/180 of 360 starters/)
  }
  await act('Returning')
  await totals([120,108,96],'80%')
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/88.9% · 96 of 108 starters/)
    assert.match(await get('.mp-explain').innerText(),/12 of 108 starters did not finish \(11.1%\)/)
    await hit(get('[data-loss="0"]'))
    assert.match(await get('.mp-explain').innerText(),/12 of 120 visitors did not start \(10%\)/)
  }
  await period.press('ArrowUp')
  await menu(true)
  await page.keyboard.press('End')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  assert(await focused('[data-period]'))
  await totals([50,10,0],'0%')
  await hit(period)
  await menu(true)
  await act('Launch day')
  await totals([0,0,0],'Unavailable')
  assert(!(await get('.mp-report').innerText()).includes('%'))
  if (ux) {
    assert.match(await get('.mp-explain').innerText(),/Drop-off is unavailable/)
    if (width===390&&!gallery) for (const w of [781,780,561,560,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  await act('New visitors')
  await totals([24,0,0],'0%')
  if (ux) assert.match(await get('.decision-note').innerText(),/Unavailable/)
  await act('Funnel definition')
  await page.keyboard.press('Escape')
  assert.equal(await period.innerText(),'Launch day')
  await hit(period)
  await page.keyboard.press('Home')
  await page.keyboard.press('Enter')
  await totals([600,360,180],'30%')
  if (ux) {
    await act('Hide drop-offs')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await get('[data-loss]').count(),0)
  }
})

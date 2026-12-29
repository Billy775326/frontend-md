import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'nerdwallet',selector:'.nw-cost',controls:'button,fieldset,.nw-ruling,.nw-plan,.nw-bill,.nw-summary,.nw-equation,span,strong',
  guide:'Assumptions',back:'Back to costs',entries:['Price','Billing','Exclusions'],
},async ({page,get,hit,act,focused,fits,ux,width,gallery})=>{
  const verify = async (totals,lead,net)=>{
    assert.deepEqual(await get('.nw-summary h4').allTextContents(),['Plan A','Plan B'])
    assert.deepEqual(await get('.nw-summary div:last-of-type strong').allTextContents(),totals)
    if (ux) {
      assert.equal(await get('.nw-ruling strong').innerText(),lead)
      if (net) assert.equal(await get('.nw-equation strong').last().innerText(),net)
    }
    await fits()
  }
  await verify(['$12','$16'],'Plan A costs $4 less')
  if (ux) {
    await act('Show calculation')
    assert(await focused('[data-alternate]'))
    assert.match(await get('#nw-proof').innerText(),/1 × \$4 = \$4/)
  }
  await act('12 months')
  await verify(['$144','$192'],'Plan A costs $48 less','$48 + $0 = $48')
  if (ux) {
    assert.match(await get('#nw-proof').innerText(),/12 × \$4 = \$48/)
    assert(await get('.nw-ruling').evaluate(el=>el.compareDocumentPosition(document.querySelector('.nw-table'))&4))
  }
  await act('Show Plan A details')
  await act('Show Plan B details')
  assert.equal(await get('.nw-bill:visible').count(),2)
  await act('3 seats')
  await verify(['$288','$288'],'Equal cost','$0 + $0 = $0')
  assert.match(await get('#nw-bill-0').innerText(),/2 × \$6 = \$12/)
  assert.match(await get('#nw-bill-1').innerText(),/2 × \$4 = \$8/)
  await act('5 seats')
  await verify(['$432','$384'],'Plan B costs $48 less','−$48 + $0 = −$48')
  await hit(get('[data-export]'))
  await verify(['$450','$384'],'Plan B costs $66 less','−$48 − $18 = −$66')
  assert.match(await get('#nw-bill-1').innerText(),/Included/)
  await act('Simulate missing rate')
  await verify(['$450','Unavailable'],'Difference unavailable')
  assert.match(await get('#nw-bill-1').innerText(),/Rate missing/)
  assert.equal(await get('.nw-equation').count(),0)
  await act('Assumptions')
  await page.keyboard.press('Escape')
  assert(await get('[data-export]').isChecked())
  assert.equal(await get('.nw-bill:visible').count(),2)
  await act('1 month')
  await verify(['$54','Unavailable'],'Difference unavailable')
  await act('Restore Plan B rate')
  await verify(['$54','$32'],'Plan B costs $22 less','−$4 − $18 = −$22')
  await act('1 seat')
  await verify(['$30','$16'],'Plan B costs $14 less','$4 − $18 = −$14')
  await act('12 months')
  await verify(['$162','$192'],'Plan A costs $30 less','$48 − $18 = $30')
  if (ux&&!gallery&&width===1280) {
    for (const size of [961,960,621,620,320,1280]) {
      await page.setViewportSize({width:size,height:785})
      await verify(['$162','$192'],'Plan A costs $30 less','$48 − $18 = $30')
    }
  }
  await act('Hide Plan B details')
  await get('[data-item="0"]').press('Escape')
  assert(await focused('[data-item="0"]'))
  assert.equal(await get('.nw-bill:visible').count(),0)
  await get('[data-export]').press('Space')
  await verify(['$144','$192'],'Plan A costs $48 less','$48 + $0 = $48')
  if (ux) {
    await act('Hide calculation')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert(!await get('#nw-proof').isVisible())
  }
})

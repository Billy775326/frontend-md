import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'paypal',selector:'.pp-requests',controls:'button,.pp-stub,.pp-check,.pp-fields,.pp-owner,.pp-amount,.pp-id,.decision-note,dialog',
  guide:'Request details',back:'Back to requests',entries:['Currency','Reference','Scope'],
},async ({page,get,act,focused,fits,ux,gallery,width})=>{
  const verify = async (id,status)=>{
    const ticket = id===92
    const owner = ticket?'Rina Patel':'Evan Park'
    const purpose = ticket?'Train tickets':'Studio supplies'
    assert.equal(await get('[aria-pressed=true]').innerText(),'Request '+id)
    assert.equal(await get('.pp-owner h3').innerText(),owner)
    assert.equal(await get('.pp-owner p').innerText(),purpose)
    assert.equal(await get('.pp-id strong').innerText(),'#'+id)
    assert.equal(await get('.pp-id span').innerText(),status)
    assert.equal(await get('.pp-amount').innerText(),'48.00 USD')
    assert.equal(await get('.pp-title .pp-keep').evaluate(el=>el.getClientRects().length),1)
    if (ux&&await get('#pp-evidence').isVisible()) {
      assert.equal(await get('#pp-evidence h4').innerText(),owner+' · #'+id)
      if (status==='Open'||status==='Reviewed') {
        assert.deepEqual(await get('.pp-fields strong').allTextContents(),[owner,'#'+id,purpose,'48.00 USD'])
        assert.deepEqual(await get('.pp-fields span:last-child').allTextContents(),
          ticket?Array(4).fill('Matches'):['Different','Different','Different','Matches'])
      } else {
        assert.equal(await get('.pp-fields').count(),0)
        assert.doesNotMatch(await get('.pp-check').innerText(),/matches/i)
      }
    }
    await fits()
  }
  if (ux) await act('Verify requester')
  await verify(91,'Open')
  await act('Review request')
  assert(await focused('[data-cancel]'))
  assert.equal(await get('[data-save]').count(),0)
  await fits()
  await page.keyboard.press('Escape')
  assert(await focused('[data-review]'))
  if (ux) assert(await get('#pp-evidence').isVisible())
  await act('Review request')
  await act('View request 92')
  assert(await focused('[data-select="1"]'))
  await verify(92,'Open')
  await act('Review request')
  assert.match(await get('dialog').innerText(),/Review #92\s+Rina Patel · Train tickets\s+48.00 USD/)
  await fits()
  await act('Cancel')
  assert(await focused('[data-review]'))
  await verify(92,'Open')
  await act('Review request')
  await act('Simulate withdrawal')
  assert(await focused('[data-reload]'))
  await verify(92,'Changed')
  assert.equal(await get('[data-save],[data-review]').count(),0)
  await act('Request 91')
  await verify(91,'Open')
  await act('Request 92')
  await verify(92,'Changed')
  await act('Reload request')
  await verify(92,'Withdrawn')
  assert.equal(await get('[data-save],[data-review]').count(),0)
  await act('Restore sample')
  await verify(92,'Open')
  if (ux&&!gallery&&width===1280) {
    for (const size of [941,940,761,760,431,430,320,1280]) {
      await page.setViewportSize({width:size,height:785})
      await verify(92,'Open')
    }
  }
  await get('[data-review]').press('Enter')
  await act('Save review')
  assert(await focused('[data-undo]'))
  await verify(92,'Reviewed')
  await act('Request details')
  await page.keyboard.press('Escape')
  await act('Request 91')
  await verify(91,'Open')
  assert.equal(await get('[data-undo]').count(),0)
  await act('Request 92')
  await verify(92,'Reviewed')
  await act('Undo review')
  await verify(92,'Open')
  assert(await focused('[data-review]'))
  if (ux) {
    await act('Close verification')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert(!await get('#pp-evidence').isVisible())
  }
})

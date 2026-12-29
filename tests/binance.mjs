import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'binance',selector:'.bn-market',controls:'button,.bn-chart,.bn-history,.bn-feed,.bn-row,.bn-time,.decision-note',
  guide:'Feed settings',back:'Back to watchlist',entries:['Currency','Timing','Instruments'],
},async ({page,get,act,focused,fits,ux,gallery})=>{
  const price = async (id,value,time,status)=>{
    const cells = await get('[data-symbol="'+id+'"] [role=cell]').allTextContents()
    assert.deepEqual([cells[0],cells[1],cells[3],cells[4]],[id+' / USD',value,time,status])
  }
  const order = async (sorted,selected)=>{
    assert.deepEqual(await get('[data-watch]').evaluateAll(els=>els.map(el=>el.dataset.watch)),sorted?['BRK','ALP']:['ALP','BRK'])
    assert.equal(await get('[data-watch][aria-pressed=true]').getAttribute('data-watch'),selected)
    assert.equal(await get('.bn-chart h3').innerText(),selected+' / USD')
    assert.equal(await get('[role=status]').count(),1)
    await fits()
  }
  await order(false,'ALP')
  await act('Pause updates')
  await price('ALP','12.40','10:01','Delayed')
  await price('BRK','42.36','10:02','Current')
  if (ux) {
    await act('Compare timestamps')
    assert.match(await get('#bn-timing').innerText(),/ALP trails BRK by 1 minute/)
    assert.equal(await get('[data-kind=waiting]').count(),1)
    assert(await focused('[data-alternate]'))
  }
  await act('Highest quote first')
  assert(await focused('[data-watch=ALP]'))
  await act('Advance 1 min')
  await order(true,'ALP')
  await act('BRK / USD')
  await get('[data-advance]').press('Enter')
  await order(true,'BRK')
  await price('ALP','12.40','10:01','Delayed')
  await price('BRK','42.35','10:04','Current')
  if (ux) assert.match(await get('#bn-timing').innerText(),/ALP trails BRK by 3 minutes/)
  if (gallery) {
    await act('Feed settings')
    await page.keyboard.press('Escape')
    await order(true,'BRK')
  }
  await act('Resume feed')
  await order(true,'BRK')
  await price('ALP','12.48','10:04','Current')
  await act('ALP / USD')
  assert.match(await get('.bn-gap').innerText(),/2 missing minutes/)
  assert.equal(await get('svg circle').count(),8)
  assert.equal(await get('svg path[stroke="#fcd535"]').count(),6)
  if (ux) {
    assert.match(await get('#bn-timing').innerText(),/Quotes aligned · 10:04 UTC/)
    assert.equal(await get('[data-kind=gap]').count(),2)
    await act('Previous quote')
    assert.equal(await get('[data-readout]').innerText(),'10:01 UTC · 12.40 USD')
    await act('Advance 1 min')
    assert.equal(await get('[data-readout]').innerText(),'10:01 UTC · 12.40 USD')
    for (let i=0;i<6;i++) await get('[data-prev]').press('Enter')
    assert(await get('[data-prev]').isDisabled())
    assert(await focused('[data-latest]'))
    await act('Latest quote')
    assert.equal(await get('[data-readout]').innerText(),'10:05 UTC · 12.40 USD')
    await act('Hide timing')
    assert(!await get('#bn-timing').isVisible())
  }
  await act('BRK / USD')
  await act('Restart replay')
  await order(true,'BRK')
  await act('Original order')
  assert(await focused('[data-watch=BRK]'))
  await act('Pause updates')
  await price('BRK','42.20','10:01','Delayed')
  await price('ALP','12.37','10:02','Current')
  for (let i=0;i<8;i++) await get('[data-advance]').press('Enter')
  assert(await get('[data-advance]').isDisabled())
  assert(await focused('[data-pause]'))
  await act('Resume feed')
  await price('BRK','42.15','10:10','Current')
  assert(await get('[data-pause]').isDisabled())
  assert(await focused('[data-start]'))
  await act('Restart replay')
  assert(!await get('[data-pause]').isDisabled())
  assert.equal(await get('.bn-gap').count(),0)
  await order(false,'BRK')
})

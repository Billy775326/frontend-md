import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'mastercard',selector:'.mc-travel',controls:'button,.mc-options,.mc-choices,.mc-title,.mc-hero,.mc-region,.decision-note,dialog',
  guide:'Trip details',back:'Back to benefits',entries:['Card','Destination','Partners'],
},async ({page,get,act,focused,fits,ux,gallery})=>{
  const verify = async (tier,region,date,status,reason)=>{
    assert.deepEqual(await get('[aria-pressed=true]').allTextContents(),['Studio '+tier,'Region '+region,date])
    const detail = get('.decision-note')
    assert.equal(await detail.locator('strong').innerText(),status)
    assert((await detail.innerText()).includes(reason))
    assert((await detail.innerText()).includes('Offer through '+(tier==='Gold'?'June 30':'July 31')+', 2027'))
    assert.equal(await detail.locator('time').evaluate(el=>el.getClientRects().length),1)
    if (ux&&await get('#mc-regions').isVisible()) {
      assert.equal(await get('[data-picked=true] strong').innerText(),region+' · '+status)
    }
    await fits()
  }
  await verify('Gold','A','June 30','Eligible','Gate House')
  await act('Region B')
  if (ux) {
    await act('Compare regions')
    assert(await focused('[data-alternate]'))
    assert(await get('.mc-region strong').first().evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight))
    assert.match(await get('.mc-copy').innerText(),/still includes Gate House/)
  }
  await verify('Gold','B','June 30','Excluded','Local partners excluded')
  await act('Open lounge guide')
  assert(await focused('[data-close]'))
  assert.match(await get('dialog').innerText(),/Unavailable in Region B/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-guide]'))
  if (ux) assert(await get('#mc-regions').isVisible())
  await act('July 1')
  assert.doesNotMatch(await get('.mc-copy').innerText(),/still includes/)
  await verify('Gold','B','July 1','Excluded','Local partners excluded')
  await act('Region A')
  await verify('Gold','A','July 1','Expired','after June 30')
  await act('Simulate lookup failure')
  await verify('Gold','A','July 1','Unknown','Retry this lookup')
  assert(await focused('[data-recover]'))
  assert(await get('[data-interrupt]').isDisabled())
  await act('Studio Plus')
  await verify('Plus','A','July 1','Eligible','Gate House')
  await act('Region B')
  await verify('Plus','B','July 1','Eligible','Orchard Club')
  await act('Open lounge guide')
  assert.match(await get('dialog').innerText(),/Orchard Club/)
  await act('Close guide')
  assert(await focused('[data-guide]'))
  await act('Studio Gold')
  if (ux) {
    await act('Retry region A')
    assert(await focused('.mc-region[data-picked=false]'))
    assert.equal(await get('[data-picked=false] strong').innerText(),'A · Expired')
    await act('Simulate lookup failure')
    await act('Region A')
    await act('Retry region B')
    await verify('Gold','A','July 1','Expired','after June 30')
    await act('Simulate lookup failure')
  } else await act('Region A')
  await act('June 30')
  await verify('Gold','A','June 30','Eligible','Gate House')
  await act('July 1')
  if (gallery) {
    await act('Trip details')
    await page.keyboard.press('Escape')
  }
  await verify('Gold','A','July 1','Unknown','Partner list unavailable')
  await get('[data-recover]').press('Enter')
  assert(await focused('.decision-note'))
  await verify('Gold','A','July 1','Expired','after June 30')
  if (ux) {
    await act('Hide regions')
    await act('Compare regions')
    await page.keyboard.press('Escape')
    assert(!await get('#mc-regions').isVisible())
    assert(await focused('[data-alternate]'))
  }
})

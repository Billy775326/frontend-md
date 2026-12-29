import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'revolut',selector:'.rv-wallet',controls:'button,.rv-card,.rv-book,.rv-line,.rv-detail,.rv-hero,.decision-note,.rv-sim',
  guide:'Wallet notes',back:'Back to accounts',entries:['Daily','Travel','Activity'],
},async ({page,root,get,act,hit,focused,fits,ux,gallery,width})=>{
  const noAmounts = async ()=>{
    const amounts = /[€£]|(?:310|820|28|11|42|14)\.(?:00|50)/
    assert.doesNotMatch(await root.evaluate(el=>el.outerHTML),amounts)
    assert.doesNotMatch(await root.ariaSnapshot(),amounts)
    await fits()
  }
  const verify = async (travel,masked)=>{
    const name = travel?'Travel · EUR':'Daily · GBP'
    assert.equal(await get('[data-account][aria-pressed=true]').innerText(),name)
    assert.equal(await get('.decision-note>span').innerText(),name)
    const background = await get('.rv-card').evaluate(el=>getComputedStyle(el).backgroundImage)
    assert(background.includes(travel?'rgb(0, 168, 126)':'rgb(73, 79, 223)'))
    assert.equal(await get('.rv-book h3').innerText(),travel?'Activity · EUR':'Activity · GBP')
    assert.deepEqual(await get('[data-record]>span:first-child').allTextContents(),travel?['Rail ticket','Museum']:['Books','Lunch'])
    if (masked) {
      await noAmounts()
      assert.equal(await get('.rv-mask').count(),3+await get('.rv-detail').count())
      assert.match(await root.ariaSnapshot(),/Amount hidden/)
    } else {
      assert.equal(await get('.decision-note strong').innerText(),travel?'€820.00':'£310.00')
      assert.deepEqual(await get('[data-record] strong').allTextContents(),travel?['−€42.00','−€14.00']:['−£28.00','−£11.50'])
      assert.doesNotMatch(await root.innerText(),travel?/£/:/€/)
    }
    await fits()
  }
  await verify(false,false)
  await hit(get('[data-record="1"]'))
  if (ux) {
    await act('Hide amounts')
    assert(await focused('[data-alternate]'))
    await verify(false,true)
    if (gallery) {
      await page.click('#before')
      await verify(false,true)
      await page.click('#after')
      await verify(false,true)
    }
  }
  await act('Delay next switch')
  await act('Travel · EUR')
  await noAmounts()
  assert.equal(await get('[data-record]').count(),0)
  assert.match(await get('.decision-note').innerText(),/Loading/)
  assert(await get('[data-delay]').isDisabled())
  await act('Daily · GBP')
  await verify(false,ux)
  await act('Release EUR response')
  assert.match(await get('.rv-sim').innerText(),/Older response ignored/)
  await verify(false,ux)
  await act('Delay next switch')
  await act('Travel · EUR')
  await act('Daily · GBP')
  await act('Fail next switch')
  await act('Travel · EUR')
  await act('Release EUR response')
  await noAmounts()
  assert(await get('[data-retry]').isVisible())
  await act('Retry account')
  await verify(true,ux)
  await get('[data-record="0"]').press('Enter')
  assert.match(await get('.rv-detail').innerText(),/Central station/)
  await verify(true,ux)
  await act('Wallet notes')
  await page.keyboard.press('Escape')
  await verify(true,ux)
  if (ux) {
    await act('Reveal amounts')
    await verify(true,false)
    assert.match(await get('.rv-detail').innerText(),/−€42.00/)
    await act('Hide amounts')
  }
  if (!gallery&&width===1280&&ux) {
    for (const size of [821,820,661,660,320,1280]) {
      await page.setViewportSize({width:size,height:785})
      await verify(true,true)
    }
  }
  await hit(get('[data-record="1"]'))
  assert.match(await get('.rv-detail').innerText(),/Harbor Gallery/)
  await verify(true,ux)
  await page.keyboard.press('Escape')
  assert(await focused('[data-record="1"]'))
  assert.equal(await get('.rv-detail').count(),0)
  await act('Delay next switch')
  await act('Daily · GBP')
  await noAmounts()
  await act('Release GBP response')
  await verify(false,ux)
  if (ux) {
    if (gallery) await page.click('#before')
    await act('Reveal amounts')
    await verify(false,false)
  }
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'coinbase',selector:'.cb-wallet',controls:'button,.cb-body,.cb-balance,.cb-entry,.cb-line,.cb-record,.cb-controls,.cb-receipt',
  guide:'Wallet details',back:'Back to activity',entries:['Wallet','Asset','Settlement'],
},async ({page,get,act,focused,fits,ux,gallery})=>{
  const verify = async status=>{
    const done = status==='Complete'
    assert.equal(await get('.cb-balance').innerText(),'Settled balance · '+(done?'8':'5')+' AUR')
    assert.equal(await get('.cb-hero p').innerText(),'Last confirmed at '+(done?'09:48':'09:30')+' UTC')
    assert.deepEqual(await get('.cb-entry div:first-child strong').allTextContents(),['TR-907','TR-906'])
    assert.deepEqual(await get('.cb-entry div:last-of-type strong').allTextContents(),['+3 AUR','+3 AUR'])
    assert.deepEqual(await get('.cb-entry div:last-of-type span').allTextContents(),[status,'Complete'])
    assert.equal(await get('[data-start]').isDisabled(),!done)
    const lines = await get('.cb-balance b').evaluate(el=>{
      const range = document.createRange()
      range.selectNodeContents(el)
      return range.getClientRects().length
    })
    assert.equal(lines,1)
    await fits()
  }
  await verify('Pending')
  if (ux) {
    await act('View TR-907 receipt')
    await act('View TR-906 receipt')
    assert.match(await get('#receipt-TR-907').innerText(),/Pending · 3 AUR/)
    assert.match(await get('#receipt-TR-906').innerText(),/2 \+ 3 = 5 AUR/)
    await act('Close earlier receipt')
    assert(await get('#receipt-TR-907').isVisible())
  }
  await act('Lose confirmation')
  await verify('Status unknown')
  assert(await focused('[data-refresh]'))
  assert.equal(await get('[data-settle],[data-again]').count(),0)
  if (ux) assert.match(await get('#receipt-TR-907').innerText(),/Awaiting verification/)
  if (gallery) {
    await act('Wallet details')
    await page.keyboard.press('Escape')
    await verify('Status unknown')
  }
  await act('Refresh status')
  await verify('Complete')
  assert(await focused('[data-again]'))
  for (let count=1;count<=2;count++) {
    await act('Repeat completion')
    await verify('Complete')
    assert.match(await get('[role=status]').innerText(),/Already recorded/)
    if (ux) assert((await get('#receipt-TR-907').innerText()).includes('ignored · '+count))
  }
  await act('Replay pending status')
  await verify('Complete')
  if (ux) {
    const receipt = get('#receipt-TR-907')
    assert.match(await receipt.innerText(),/5 \+ 3 = 8 AUR/)
    assert.match(await receipt.innerText(),/Earlier event ignored/)
    await act('View TR-906 receipt')
    assert.doesNotMatch(await get('#receipt-TR-906').innerText(),/ignored/)
    await get('[data-receipt="TR-906"]').press('Escape')
    assert(!await get('#receipt-TR-906').isVisible())
    assert(await receipt.isVisible())
    await act('Close receipt')
    assert(await focused('[data-alternate]'))
  }
  await act('Restart simulation')
  await verify('Pending')
  assert(await focused('[data-settle]'))
  await get('[data-settle]').press('Enter')
  await verify('Complete')
  if (ux) {
    await act('View TR-907 receipt')
    assert.doesNotMatch(await get('#receipt-TR-907').innerText(),/ignored/)
    await get('[data-alternate]').press('Escape')
    assert(!await get('#receipt-TR-907').isVisible())
  }
})

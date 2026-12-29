import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'squareup',selector:'.sq-register',controls:'button,.sq-layout,.sq-cart,.sq-paper,.sq-lines div,.sq-due,.sq-handoff,dialog',
  guide:'Order details',back:'Back to order',entries:['Customer','Menu','Service'],
},async ({page,get,act,hit,focused,fits,ux,gallery,width})=>{
  const preview = get('#sq-copy .sq-paper')
  const fixture = get('.sq-issued .sq-paper')
  const checkPaper = async (paper,extra)=>{
    assert.equal(await paper.locator('p').first().innerText(),'SC-018 · Takeaway')
    assert.deepEqual(await paper.locator('.sq-lines span').allTextContents(),
      [(extra?'2':'1')+' × Coffee @ $4.00','1 × Bun @ $3.00'])
    assert.deepEqual(await paper.locator('.sq-lines strong').allTextContents(),[extra?'$8.00':'$4.00','$3.00'])
    assert.equal(await paper.locator('.sq-due strong').innerText(),extra?'$11.00':'$7.00')
    assert.equal(await paper.locator('p').last().innerText(),(extra?'3':'2')+' items · 2 lines · USD')
    assert(await paper.locator('.sq-lines div,.sq-due').evaluateAll(lines=>lines.every(line=>{
      const [name,amount] = Array.from(line.children,el=>el.getBoundingClientRect())
      return name.right<=amount.left&&Math.abs(name.top-amount.top)<4
    })))
    await fits()
  }
  const verify = async extra=>{
    assert.equal(await get('.sq-cart h3').innerText(),'Order SC-018')
    assert.deepEqual(await get('.sq-cart .sq-lines strong').allTextContents(),[extra?'$8.00':'$4.00','$3.00'])
    assert.equal(await get('.sq-cart .sq-due strong').innerText(),extra?'$11.00':'$7.00')
    if (ux) await checkPaper(preview,extra)
    await fits()
  }
  await act('Add one coffee')
  await verify(true)
  await hit(get('[type=checkbox]'))
  await act('Print receipt')
  assert.match(await get('[role=alert]').innerText(),/Paper jam · SC-018/)
  assert(!await get('dialog').isVisible())
  assert(await focused('[data-print]'))
  await act('Order details')
  await page.keyboard.press('Escape')
  await act('Reprint receipt')
  assert(await focused('[data-close]'))
  assert.equal(await get('dialog h4').innerText(),'Reprinted · SC-018')
  await checkPaper(fixture,true)
  if (ux) assert.equal(await fixture.innerText(),await preview.innerText())
  await page.keyboard.press('Escape')
  assert(await focused('[data-print]'))
  if (ux&&!gallery&&width===1280) {
    for (const size of [961,960,741,740,320,1280]) {
      await page.setViewportSize({width:size,height:785})
      await verify(true)
    }
  }
  await act('Remove extra coffee')
  assert.equal(await get('.sq-message').count(),0)
  await verify(false)
  await act('Digital copy')
  assert.equal(await get('dialog h4').innerText(),'Digital copy prepared · SC-018')
  await checkPaper(fixture,false)
  await act('Close copy')
  assert(await focused('[data-digital]'))
  await get('[type=checkbox]').press('Space')
  await act('Print receipt')
  await act('Add one coffee')
  assert.equal(await get('[role=alert]').count(),0)
  await get('[data-print]').press('Enter')
  assert.equal(await get('dialog h4').innerText(),'Printed · SC-018')
  await checkPaper(fixture,true)
  await act('Close copy')
  if (ux) {
    await act('Back to register')
    await act('Remove extra coffee')
    assert(!await preview.isVisible())
    assert.equal(await get('[data-print]').count(),0)
    await act('Print preview')
    await verify(false)
    await page.keyboard.press('Escape')
    assert(!await preview.isVisible())
    assert(await focused('[data-alternate]'))
  }
})

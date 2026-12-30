import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'oura',selector:'.oura-week',guide:'Week guide',back:'Back to your week',
  entries:['Week','Samples','Gaps'],
  controls:'h2,h3,button,.oura-top,.oura-chart,.oura-actions,.oura-sync,.decision-note',
},async ({page,get,hit,act,focused,fits,ux})=>{
  const value = get('.oura-day h3')
  const day = i=>get('[data-day="'+i+'"]')
  const coverage = async (count,mean)=>{
    assert.deepEqual(await get('.decision-note strong').allTextContents(),[count+' of 7 days',mean+' min'])
  }
  const check = async (i,text)=>{
    assert.equal(await value.innerText(),text)
    assert.equal(await day(i).getAttribute('aria-pressed'),'true')
    assert.equal(await get('[data-day][aria-pressed=true]').count(),1)
    if (ux && await get('.oura-selection').isVisible())
      assert((await get('.oura-selection').innerText()).includes(text))
  }
  assert.equal(await get('[data-day]').count(),7)
  await check(2,'84 min')
  for (const [i,n] of [70,98,84,66,92,81,72].entries()) {
    await hit(day(i))
    await check(i,n+' min')
  }
  await page.keyboard.press('Home')
  await check(0,'70 min')
  await page.keyboard.press('End')
  await check(6,'72 min')
  await page.keyboard.press('ArrowLeft')
  await check(5,'81 min')
  await page.keyboard.press('ArrowRight')
  await check(6,'72 min')
  if (ux) {
    await act('Check coverage')
    await coverage(7,'80.4')
  }
  await act('Remove Wednesday')
  await check(6,'72 min')
  assert(await focused('[data-sync]'))
  assert.equal(await get('.oura-gap').count(),1)
  await act('Wednesday, June 3, no reading')
  await check(2,'No reading')
  assert.equal(await day(2).locator('.oura-fill').count(),0)
  if (ux) await coverage(6,'79.8')
  await fits()
  await act('Previous week')
  assert(await focused('[data-week]'))
  await check(2,'0 min')
  assert.equal(await get('[data-sync]').count(),0)
  assert.equal(await get('.oura-gap').count(),0)
  assert.equal(await day(2).locator('.oura-fill').count(),1)
  await act('Wednesday, May 27, 0 active minutes')
  if (ux) await coverage(7,'63.0')
  await fits()
  await act('Next week')
  await check(2,'No reading')
  if (ux) await coverage(6,'79.8')
  await act('Restore reading')
  await check(2,'84 min')
  assert.equal(await get('.oura-gap').count(),0)
  if (ux) {
    await coverage(7,'80.4')
    await act('Close coverage')
    assert(await focused('[data-alternate]'))
    assert(!await get('.decision-note').isVisible())
  }
  assert(await get('.oura-photo').evaluate(async el=>{
    const img = new Image()
    img.src = getComputedStyle(el).backgroundImage.slice(5,-2)
    await img.decode()
    return img.naturalWidth===1020
  }))
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'posthog',selector:'.ph-log',controls:'button,.ph-player,.ph-ticks,.ph-store,.ph-events,.ph-controls',
  guide:'Recording',back:'Back to replay',entries:['Device','Session','Privacy'],
},async ({page,get,hit,act,focused,fits,gallery,ux,width})=>{
  const slider = get('input')
  const event = t=>hit(get('[data-seek="'+t+'"]'))
  async function at(t) {
    assert.equal(await slider.inputValue(),String(t))
    assert.equal(await get('[data-clock]').innerText(),'00:'+String(t).padStart(2,'0')+' paused')
  }
  await at(6)
  if (ux) {
    await act('Bookmark 00:06')
    assert(await focused('[data-alternate]'))
  }
  await event(18)
  await act('Inspect error')
  await at(42)
  assert.match(await get('[data-preview]').innerText(),/Postal code is required/)
  await event(28)
  await at(42)
  assert.match(await get('.ph-annotation').innerText(),/Payment hidden for privacy/)
  await fits()
  await act('Recording')
  await page.keyboard.press('Escape')
  assert.match(await get('.ph-gap').innerText(),/00:42/)
  await event(42)
  if (ux) {
    assert.match(await get('.ph-origin').innerText(),/00:18/)
    assert.equal(await get('[data-jump]').innerText(),'Saved · 00:06')
  }
  await act('Return to start')
  await at(ux?18:6)
  if (ux) {
    await act('Saved · 00:06')
    await at(6)
    await act('Clear bookmark')
    assert.equal(await get('[data-jump]').count(),0)
    await event(18)
    await get('[data-alternate]').press('Enter')
    await event(6)
    await act('Saved · 00:18')
    await at(18)
    await act('Clear bookmark')
  } else await event(18)
  for (let i=0;i<7;i++) await slider.press('ArrowRight')
  await at(25)
  await slider.press('ArrowRight')
  await at(25)
  assert.match(await get('.ph-gap').innerText(),/hidden/)
  await slider.press('ArrowRight')
  await at(32)
  await slider.press('ArrowLeft')
  await at(32)
  await slider.press('ArrowLeft')
  await at(25)
  await act('Play')
  await get('.ph-gap:not(:empty)').waitFor()
  await at(25)
  await act('Play')
  await act('Pause')
  await at(32)
  await slider.press('End')
  await at(59)
  await act('Replay')
  await act('Recording')
  await page.keyboard.press('Escape')
  await at(0)
  await event(6)
  await act('Play')
  await page.waitForFunction(()=>document.querySelector('.ph-log input').value==='7')
  await act('Pause')
  await at(7)
  if (width===390&&!gallery) {
    for (const w of [801,800,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  await event(6)
  await at(6)
})

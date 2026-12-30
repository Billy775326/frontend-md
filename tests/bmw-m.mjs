import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'bmw-m',selector:'.north-lap',guide:'Session',back:'Back to lap',
  entries:['Circuit','Vehicle','Timing'],
  controls:'button,.north-display,.north-console,.north-select,.north-window,.decision-note',
},async ({page,get,act,focused,fits,ux,gallery,touch})=>{
  const video = get('video')
  const slider = get('input')
  const seeked = t=>page.waitForFunction(t=>{
    const v = document.querySelector('.north-lap video')
    return v.readyState>=2 && !v.seeking && Math.abs(v.currentTime-t)<0.04
  },t)
  const sector = async (n,label)=>{
    assert.equal(await get('[data-section][aria-pressed=true]').innerText(),'Sector '+n)
    assert.equal(await get('.north-window strong').innerText(),label)
    if (ux) assert.equal(await get('[aria-current] strong').innerText(),[34,28,29][n-1]+' seconds')
  }
  await seeked(0)
  if (!gallery) assert(await video.evaluate(v=>v.src.startsWith('data:video/webm;')))
  if (ux) await act('Show splits')
  await sector(1,'00:00 — 00:34')
  await act('Play replay')
  await page.waitForFunction(()=>document.querySelector('.north-lap video').currentTime>.05)
  await act('Pause replay')
  if (touch) await act('Sector 2')
  else await get('[data-section="1"]').press('Enter')
  await seeked(34)
  await sector(2,'00:34 — 01:02')
  if (ux) assert.equal(await get('.north-split-clock strong').innerText(),'00:28')
  if (touch) {
    await slider.tap({position:{x:12,y:22}})
    await sector(1,'00:00 — 00:34')
    await act('Sector 2')
    await seeked(34)
  }
  await slider.press('ArrowLeft')
  await seeked(33)
  await sector(1,'00:00 — 00:34')
  await video.evaluate(v=>v.currentTime=33.92)
  await act('Play replay')
  await page.waitForSelector('[data-section="1"][aria-pressed=true]')
  await sector(2,'00:34 — 01:02')
  await act('Sector 3')
  assert(await video.evaluate(v=>v.paused && v.hidden))
  assert(await slider.isDisabled())
  assert(await get('[data-play]').isDisabled())
  await sector(3,'01:02 — 01:31')
  await fits()
  await act('Sector 2')
  await seeked(34)
  await video.evaluate(v=>v.src='data:video/webm;base64,AAAA')
  await get('button[data-play]').filter({hasText:'Retry replay'}).waitFor()
  assert(await slider.isDisabled())
  await sector(2,'00:34 — 01:02')
  await act('Retry replay')
  await seeked(34)
  assert(await slider.isEnabled())
  await slider.press('End')
  await seeked(62)
  await act('Replay lap')
  await page.waitForSelector('[data-section="0"][aria-pressed=true]')
  await act('Pause replay')
  await act('Sector 1')
  await seeked(0)
  if (ux) {
    await act('Hide splits')
    assert(await focused('[data-alternate]'))
    assert(!await get('.decision-note').isVisible())
  }
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'suno',selector:'.night-takes',guide:'Recording notes',back:'Back to drafts',
  entries:['Take A','Take B','Playback'],
  controls:'button,h2,.night-console,.night-controls,.night-pick,.night-wave,.night-cue,.decision-note',
},async ({page,get,act,focused,fits,ux,touch})=>{
  const slider = get('input')
  const media = get('audio')
  const same = await media.elementHandle()
  const clock = async text=>assert.equal(await get('output').innerText(),text)
  const waitForTime = async (time,playing=false)=>page.waitForFunction(({time,playing})=>{
    const el = document.querySelector('.night-console audio')
    return !el.seeking && el.readyState>=2 && el.paused!==playing &&
      (playing ? el.currentTime>time : Math.abs(el.currentTime-time)<0.1)
  },{time,playing})
  const clamp = async ()=>{
    await clock('00:24 / 00:24')
    assert.equal(await get('.night-state').innerText(),'Clamped to 00:24')
    assert.equal(await get('.night-wave i.past').count(),80)
    await waitForTime(24)
  }
  await waitForTime(38)
  await clock('00:38 / 01:00')
  await act('Take B')
  await clamp()
  if (ux) {
    await act('Audition from start')
    await waitForTime(0.01,true)
    await act('Restore playhead')
    await clamp()
    assert(await focused('[data-alternate]'))
  }
  await act('Take A')
  await waitForTime(38)
  await act('Play')
  await waitForTime(38,true)
  await act('Take B')
  await clamp()
  assert(await same.evaluate(el=>el.isConnected))
  await act('Replay')
  await waitForTime(0.01,true)
  await act('Pause')
  await slider.press('Home')
  await slider.press('ArrowRight')
  await clock('00:01 / 00:24')
  await act('Take A')
  await waitForTime(1)
  if (touch) {
    const box = await slider.boundingBox()
    await slider.tap({position:{x:box.width*0.3,y:20}})
    assert(Number(await slider.inputValue())>8)
  }
  await slider.press('End')
  await clock('01:00 / 01:00')
  await slider.press('Home')
  await slider.press('ArrowRight')
  await waitForTime(1)
  if (ux) {
    await act('Audition from start')
    await act('Take B')
    await act('Restore playhead')
    await waitForTime(1)
    await clock('00:01 / 00:24')
    await fits()
    await act('Take A')
  }
  await media.evaluate(el=>{el.src='data:audio/mpeg;base64,AA=='})
  await page.waitForFunction(()=>document.querySelector('.night-state').textContent==='Recording unavailable')
  await clock('00:01 / 01:00')
  await act('Retry playback')
  await waitForTime(1,true)
  await act('Pause')
  assert.equal(await media.count(),1)
})

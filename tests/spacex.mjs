import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'spacex',selector:'.polar-mission',guide:'Flight plan',back:'Back to timeline',
  entries:['Destination','Window','Coverage'],
  controls:'h2,h3,button,time,.polar-heading,.polar-current,.polar-history,.polar-media,.decision-note',
},async ({page,get,act,focused,fits,ux,gallery})=>{
  const current = get('.polar-current')
  const video = get('video')
  const media = await video.elementHandle()
  const timeline = async times=>{
    assert.deepEqual(await current.locator('time').allTextContents(),times)
    if (times.length===2) {
      const ids = await current.locator('time').evaluateAll(nodes=>nodes.map(n=>n.dateTime))
      assert.equal(ids[0],ids[1])
    }
  }
  const note = async text=>assert((await get('.decision-note').innerText()).includes(text),text)
  await timeline(['June 14 at 14:00 UTC'])
  assert(await video.evaluate(el=>el.paused))
  await act('Play replay')
  await page.waitForFunction(()=>document.querySelector('.polar-media video').currentTime>0)
  if (ux) {
    await act('Add Beijing time')
    await act('Save reminder')
    await note('22:00 Beijing')
  }
  assert(!await media.evaluate(el=>el.paused))
  await act('Pause replay')
  const paused = await media.evaluate(el=>el.currentTime)
  await act('Delay 30 min')
  await timeline(ux?['June 14 at 14:30 UTC','June 14 at 22:30 Beijing']:['June 14 at 14:30 UTC'])
  await act('View original time')
  assert((await get('.polar-history').innerText()).includes('14:00 UTC'))
  if (ux) {
    await note('Reminder needs updating')
    await note('22:00 Beijing')
    await act('Update reminder')
    await note('22:30 Beijing')
  }
  await fits()
  await act('Hide original time')
  await act('Put on hold')
  assert(await focused('[data-resume]'))
  assert.equal(await get('time').count(),0)
  if (ux) {
    await note('Reminders paused')
    assert.equal(await get('[data-keep]').count(),0)
  }
  await act('Set new window')
  await timeline(ux?['June 14 at 16:20 UTC','June 15 at 00:20 Beijing']:['June 14 at 16:20 UTC'])
  if (ux) {
    await note('Reminder needs updating')
    await act('Update reminder')
    await note('June 15 at 00:20 Beijing')
    await act('UTC only')
    await timeline(['June 14 at 16:20 UTC'])
    await act('Clear reminder')
    await note('No reminder saved')
  }
  await act('Reset schedule')
  await timeline(['June 14 at 14:00 UTC'])
  assert(await media.evaluate((el,time)=>el.isConnected&&el.paused&&el.currentTime===time,paused))
  await act('Flight plan')
  await page.keyboard.press('Escape')
  await page.waitForFunction(time=>{
    const el = document.querySelector('.polar-media video')
    return el?.readyState>=2 && el.paused && Math.abs(el.currentTime-time)<0.05
  },paused)
  await act('Play replay')
  await video.evaluate(el=>{el.currentTime=el.duration-0.12})
  await page.waitForFunction(()=>document.querySelector('.polar-media video').ended)
  assert.equal(await get('[data-playback]').innerText(),'Replay ended')
  if (!gallery) {
    await video.evaluate(el=>{el.src='data:video/webm;base64,AA=='})
    await page.waitForFunction(()=>document.querySelector('[data-play]').disabled)
    await act('Delay 30 min')
    await timeline(['June 14 at 14:30 UTC'])
  }
})

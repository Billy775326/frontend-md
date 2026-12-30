import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'spotify',selector:'.evening-mix',guide:'Session',back:'Back to queue',
  entries:['Playlist','Playback','Queue'],
  controls:'h2,button,.mix-list,.mix-player,.mix-entries,.mix-row,.mix-current,.decision-note',
},async ({page,get,act,focused,fits,ux,hit})=>{
  const media = get('audio')
  const element = await media.elementHandle()
  const names = async values=>assert.deepEqual(await get('.mix-entries strong').allTextContents(),values)
  const current = async name=>assert((await get('.mix-current strong').innerText()).endsWith(name))
  const playing = async file=>{
    await page.waitForFunction(name=>{
      const el = document.querySelector('.evening-mix audio')
      return el.readyState>=2 && !el.paused && el.currentTime>0 && document.querySelector('.mix-current strong').innerText.endsWith(name)
    },file)
    assert(await element.evaluate(el=>el.isConnected))
  }
  const separated = async ()=>assert(await get('.mix-body').evaluate(el=>
    el.getBoundingClientRect().bottom<=el.nextElementSibling.getBoundingClientRect().top+1))
  await separated()
  await names(['Next · Iris','Echo'])
  assert.equal(await get('output').innerText(),'01:12')
  await act('Play preview')
  await playing('Orbit')
  const start = await media.evaluate(el=>el.currentTime)
  if (ux) {
    await act('Compact player')
    await hit(get('[data-failure]'))
    await act('Move Echo to next')
    await names(['Next · Iris','Echo'])
    await playing('Orbit')
  }
  await act('Move Echo to next')
  await names(['Next · Echo','Iris'])
  await act(ux?'Undo move':'Undo reorder')
  await names(['Next · Iris','Echo'])
  assert(await focused('[data-move="Echo"]'))
  await playing('Orbit')
  assert(await media.evaluate((el,before)=>el.currentTime>before,start))
  await act('Pause preview')
  const paused = await media.evaluate(el=>el.currentTime)
  if (ux) {
    await act('Queue Echo again')
    await names(['Next · Iris','Echo','Echo copy'])
    assert(await get('[data-copy]').isDisabled())
    await hit(get('[data-failure]'))
    await act('Move Echo copy to next')
    await names(['Next · Iris','Echo','Echo copy'])
    assert((await get('.mix-status').innerText()).includes('Move failed'))
    assert(!await get('[data-failure]').isChecked())
    await act('Move Echo copy to next')
    await names(['Next · Echo copy','Iris','Echo'])
    await separated()
    await fits()
    await act('Undo move')
    await names(['Next · Iris','Echo','Echo copy'])
    await act('Expand cover')
  }
  await act('Move Echo to next')
  assert.equal(await media.evaluate(el=>el.currentTime),paused)
  await act('Play preview')
  await playing('Orbit')
  await media.evaluate(el=>{el.currentTime=el.duration-0.1})
  await playing('Echo')
  assert(await focused('[data-play]'))
  assert.equal(await get('[data-undo]').count(),0)
  await act('Next track')
  await playing('Iris')
  if (ux) {
    await act('Pause preview')
    await act('Next track')
    await current('Echo copy')
    assert(await media.evaluate(el=>el.paused))
    await act('Play preview')
    await playing('Echo copy')
  }
  assert(await get('[data-next]').isDisabled())
  await media.evaluate(el=>{el.currentTime=el.duration-0.1})
  await page.waitForFunction(()=>document.querySelector('.evening-mix audio').ended)
  assert.equal(await get('[data-audio-status]').innerText(),'Queue ended')
  await act('Play preview')
  await playing(ux?'Echo copy':'Iris')
  await act('Pause preview')
})

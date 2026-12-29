import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'zapier',selector:'.zp-flow',controls:'button,.zp-path,.zp-row,.zp-steps,.zp-steps section,.zp-value',
  guide:'Workflow settings',back:'Back to workflow',entries:['Source','Destination','Notifications'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const route = get('.zp-path b')
  const output = get('.zp-value p')
  const mapping = get('[data-test]')
  const preview = get('[data-notice]')
  const independent = await get('.zp-footer span').innerText()
  const paused = async ()=>{
    assert(await preview.isDisabled())
    assert.equal(await preview.getAttribute('aria-expanded'),'false')
    assert.equal(await mapping.isEnabled(),true)
    assert.equal(await get('.zp-footer span').innerText(),independent)
    assert.deepEqual((await output.allTextContents()).slice(1),['No verified output','Waiting for a valid mapping'])
    await fits()
  }
  if (ux) {
    await act('Trace dependencies')
    assert.equal(await route.innerText(),'Email → Map [passed] → Notify [ready]')
    for (const [name,stage] of [['source','source'],['mapping','map'],['notification','notify']]) {
      await act('Inspect '+name)
      assert(await focused('[data-stage='+stage+']'))
    }
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    await act('Trace dependencies')
  }
  await act('Preview notification')
  assert.equal(await output.last().innerText(),'New lead · team@example.org')
  await act('Change source field')
  await paused()
  if (ux) assert.match(await route.innerText(),/Map \[stale\] → Notify \[paused\]/)
  await act('Test mapping')
  await paused()
  assert(await focused('[data-sample]'))
  assert.match(await get('[role=alert]').innerText(),/empty in sample A/)
  if (ux) assert.match(await route.innerText(),/Map \[failed\]/)
  await act('Retry test')
  await paused()
  await act('Load sample B')
  await paused()
  assert.equal(await output.first().innerText(),'studio@example.org')
  await act('Test mapping')
  assert(await focused('[data-stage=map]'))
  assert(await mapping.isDisabled())
  assert.equal(await output.nth(1).innerText(),'studio@example.org')
  await act('Preview notification')
  assert.equal(await output.last().innerText(),'New lead · studio@example.org')
  await page.keyboard.press('Escape')
  assert(await focused('[data-notice]'))
  assert.equal(await preview.getAttribute('aria-expanded'),'false')
  await act('Preview notification')
  if (width===390&&!gallery) for (const w of [941,940,461,460,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Close preview')
  await act('Load sample A')
  await paused()
  await act('Restore tested mapping')
  assert.equal(await output.nth(1).innerText(),'team@example.org')
  assert(await preview.isEnabled())
  if (ux) await act('Hide dependency path')
  await act('Reset example')
  assert(await focused('[data-source]'))
  assert.equal(await route.count(),0)
})

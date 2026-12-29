import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'dribbble',selector:'.dr-wall',controls:'button,.dr-grid,.dr-shot,.dr-meta,.dr-profile,.dr-controls,.dr-search',
  guide:'Collection brief',back:'Back to collection',entries:['Mood','Format','Team'],
},async ({page,get,act,hit,focused,fits,ux,width,gallery})=>{
  const query = get('#dr-query')
  const shots = get('[data-shot]')
  const count = get('.dr-head b')
  const selected = id=>get('[data-save="'+id+'"]').getAttribute('aria-pressed')
  const assertVisible = async css=>{
    assert(await focused(css))
    assert(await get(css).evaluate(node=>{
      const box = node.getBoundingClientRect()
      return box.top>=0&&box.bottom<=innerHeight
    }))
  }
  await query.fill('missing')
  await act('Search')
  assert.equal(await shots.count(),0)
  await act('Clear filters')
  assert.equal(await shots.count(),8)
  await act('Fail next sync')
  await act('Allow sync')
  await act('Fail next sync')
  await act('Save Orbit')
  assert.equal(await selected(0),'false')
  assert.equal(await selected(1),'true')
  assert.match(await get('[role=alert]').innerText(),/Orbit/)
  await get('[data-save="0"]').press('Enter')
  assert.equal(await count.innerText(),'2 saved')
  await act('Saved only')
  assert.equal(await shots.count(),2)
  if (ux) {
    await act('View Arun')
    assert(await focused('[data-back]'))
    await act('Remove Orbit')
    await act('Back to results')
    await assertVisible('[data-author="1"]')
    assert.match(await get('.decision-note').innerText(),/nearest match/)
    await act('View June')
    await act('Remove Sierra')
    await page.keyboard.press('Escape')
    assert(await focused('#dr-query'))
    assert.equal(await shots.count(),0)
    await act('Clear filters')
    await query.fill('Dara')
    await query.press('Enter')
    assert.equal(await shots.count(),2)
    await act('More by Dara')
    await act('Save Pulse')
    await act('Back to results')
    assert.equal(await query.inputValue(),'Dara')
    await assertVisible('[data-author="5"]')
    await act('Clear filters')
    for (const id of [0,1,2,3,4,5,6,7]) {
      await hit(get('[data-author="'+id+'"]'))
      assert.equal(await shots.count(),2)
      assert.equal(await count.innerText(),'1 saved')
      if (id===7&&width===1280) await page.setViewportSize({width:390,height:785})
      await page.keyboard.press('Escape')
      await assertVisible('[data-author="'+id+'"]')
      if (id===7) await page.setViewportSize({width,height:785})
    }
  } else await act('Saved only')
  if (width===390&&!gallery) for(const w of [1121,1120,866,865,591,590,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Reset example')
  for (let i=0;i<8;i++) {
    const button = get('[data-save="'+i+'"]')
    await hit(button)
    assert.equal(await selected(i),i===1?'false':'true')
    await hit(button)
    assert.equal(await selected(i),i===1?'true':'false')
  }
  assert.equal(await count.innerText(),'1 saved')
})

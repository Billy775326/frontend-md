import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'miro',selector:'.mr-workshop',controls:'button,.mr-session,.mr-board,.mr-grid,.mr-paper,.mr-review,.mr-tools',
  guide:'Facilitator notes',back:'Back to workshop',entries:['Round','Idea A','Idea B'],
},async ({page,get,act,hit,focused,fits,ux,gallery})=>{
  const card = id=>get('[data-idea="'+id+'"]')
  const ballot = id=>get('[data-ballot="'+id+'"]')
  async function verify(order,mine) {
    assert.deepEqual(await get('[data-idea]').evaluateAll(cards=>cards.map(el=>el.dataset.idea)),[...order])
    assert.equal(await get('.mr-session strong').innerText(),['2 votes left','1 vote left','0 votes left'][mine.length])
    for (const [index,id] of [...order].entries()) {
      const own = mine.includes(id)
      const votes = {A:1,B:4,C:0}[id]+Number(own)
      assert.equal(await card(id).locator('strong').innerText(),id+' · '+votes+(votes===1?' vote':' votes'))
      assert.match(await card(id).locator('.mr-slot').innerText(),new RegExp('^Slot '+(index+1)))
      assert.equal(await ballot(id).isDisabled(),mine.length===2&&!own)
      if (ux) assert.equal(await get('[data-locate="'+id+'"]').count(),Number(own))
    }
    await fits()
  }
  await verify('AB','')
  await act('Vote for B')
  await act('Move idea B')
  await verify('BA','B')
  await act('Duplicate B')
  assert(await focused('[data-idea="C"]'))
  assert(await get('[data-copy]').isDisabled())
  assert.equal(await card('C').locator('h3').innerText(),await card('B').locator('h3').innerText())
  await verify('BAC','B')
  if (ux) {
    await act('Open second ballot')
    assert.equal(await get('[data-window]').getAttribute('aria-expanded'),'true')
    await act('Vote for A')
    await verify('BAC','AB')
    await act('Submit C')
    await verify('BAC','AB')
    assert.match(await get('[role=alert]').innerText(),/C was not added/)
    assert(await focused('[data-receipt]'))
    await act('Remove A')
    await act('Submit C')
    await verify('BAC','BC')
    assert.match(await get('[data-receipt]').innerText(),/recorded for C/)
    await act('Close second ballot')
    assert(await focused('[data-window]'))
    for (const id of ['B','C']) {
      await act('Locate idea '+id)
      assert(await focused('[data-ballot="'+id+'"]'))
      assert(await ballot(id).evaluate(el=>{
        const r=el.getBoundingClientRect()
        return r.top>document.querySelector('.mr-session').getBoundingClientRect().bottom&&r.bottom<=innerHeight
      }))
    }
    await act('Withdraw from C')
    await act('Open second ballot')
    await act('Withdraw vote')
    await act('Remove B')
    assert.match(await get('[role=alert]').innerText(),/already changed/)
    await verify('BAC','')
    await act('Vote for B')
    await act('Submit B')
    assert.match(await get('[role=alert]').innerText(),/already changed/)
    await verify('BAC','B')
    await page.keyboard.press('Escape')
    assert(!await get('#mr-second').isVisible())
    assert(await focused('[data-window]'))
  } else {
    await act('Vote for C')
    await verify('BAC','BC')
    await act('Withdraw from C')
  }
  if (gallery) {
    await act('Facilitator notes')
    await page.keyboard.press('Escape')
    await verify('BAC','B')
  }
  await ballot('B').press('Enter')
  await verify('BAC','')
  await get('[data-move]').press('Space')
  await verify('ABC','')
  await hit(ballot('A'))
  await verify('ABC','A')
  if (ux) await act('Locate idea A')
  await act('Withdraw from A')
  await verify('ABC','')
})

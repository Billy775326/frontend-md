import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'planetscale',selector:'.ps-manual',controls:'button,.ps-diff,.ps-schemas,pre,.ps-pair,.ps-boundary',
  guide:'Schema notes',back:'Back to diff',entries:['Source','Feature','Table'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const mark = get('[data-mark]')
  const impact = get('[data-impact]')
  const snapshots = get('.ps-schemas pre')
  async function endpoints(names) {
    assert.deepEqual(await get('.ps-boundary strong').allTextContents(),names)
    if (ux) {
      assert.deepEqual(await snapshots.evaluateAll(nodes=>nodes.map(el=>el.textContent.split('+-- ')[1])),
        names.map(name=>name==='main'?'region absent':'region TEXT'))
    }
    await fits()
  }
  if (ux) {
    await act('Compare schemas')
    await act('Hide schemas')
    assert.equal(await snapshots.count(),0)
    await get('[data-alternate]').press('Enter')
    await act('Mark reviewed')
    assert.match(await get('.ps-review').innerText(),/Reviewed locally · main → feature/)
  }
  await endpoints(['main','feature'])
  await act('Swap branches')
  assert(await focused('[data-swap]'))
  await endpoints(['feature','main'])
  assert.match(await get('.ps-diff').innerText(),/DROP COLUMN region/)
  if (ux) {
    assert(await mark.isDisabled())
    assert.match(await get('.ps-impact').innerText(),/3 of 4 sample orders/)
  }
  await act('Inspect affected rows')
  assert.equal(await impact.getAttribute('aria-expanded'),'true')
  assert.deepEqual(await get('.ps-pair span:last-child').allInnerTexts(),['West','East','NULL','North'])
  await fits()
  if (ux) {
    await act('Mark reviewed')
    await act('Hide affected rows')
    await act('Undo review')
    assert(await mark.isDisabled())
    await act('Inspect affected rows')
    await act('Mark reviewed')
  }
  await act('Simulate unavailable snapshot')
  assert(await focused('[data-retry]'))
  assert.equal(await get('.ps-values').count(),0)
  assert.match(await get('[role=alert]').innerText(),/unknown/)
  if (ux) {
    assert(await mark.isDisabled())
    assert.doesNotMatch(await get('.ps-impact').innerText(),/3 of 4/)
  }
  await act('Schema notes')
  await page.keyboard.press('Escape')
  assert(await focused('[data-view]'))
  await act('Retry lookup')
  assert(await focused('[data-impact]'))
  assert.match(await get('.ps-values p').innerText(),/3 populated values/)
  await act('Hide affected rows')
  await act('Simulate unavailable snapshot')
  await act('Restore snapshot')
  assert(await focused('[data-impact]'))
  await fits()
  if (width===390&&!gallery) {
    for (const w of [681,680,390]) {
      await page.setViewportSize({width:w,height:w===680?510:785})
      await fits()
      assert.equal(await get('.ps-boundary').evaluate(el=>getComputedStyle(el).position),w===680?'static':'sticky')
    }
  }
  if (ux) await act('Mark reviewed')
  await page.keyboard.press('Escape')
  assert(await focused('[data-impact]'))
  assert.equal(await impact.getAttribute('aria-expanded'),'false')
  await act('Reset branches')
  await endpoints(['main','feature'])
  assert.match(await get('.ps-diff').innerText(),/ADD COLUMN region/)
  assert.equal(await impact.count(),0)
  if (ux) {
    assert.match(await get('.ps-review').innerText(),/Awaiting review/)
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await snapshots.count(),0)
  }
})

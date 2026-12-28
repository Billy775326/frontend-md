import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'oracle',selector:'.or-book',controls:'button,.or-body,.or-evidence,.or-line,.or-problem',
  guide:'Source documents',back:'Back to invoice',entries:['Purchase order','Receiving','Billing'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const cable = '[data-inspect="01"]'
  const evidence = get('.or-evidence')
  async function quantities(id,expected) {
    const row = get('[data-line="'+id+'"]')
    assert.deepEqual(await row.locator('[role=cell] b').allTextContents(),expected.map(String))
    if (page.viewportSize().width<=390) {
      assert.deepEqual(await row.locator('small:visible').allInnerTexts(),['Ordered','Received','Billed'])
    }
    await fits()
  }
  await quantities('01',[16,12,16])
  await quantities('02',[3,3,3])
  await act('Inspect stands')
  assert.match(await evidence.innerText(),/Line 02 · Stand/)
  assert.match(await evidence.innerText(),/3 stands posted/)
  if (ux) {
    await act('Only exceptions')
    assert.equal(await evidence.count(),0)
    assert.equal(await get('[data-line="02"]').count(),0)
    assert.match(await get('.or-action').innerText(),/4 cables outstanding/)
  } else await act('Close receipt')
  await act('Fail next receipt lookup')
  await act('Use normal lookup')
  await act('Fail next receipt lookup')
  await act('Inspect mismatch')
  assert.match(await evidence.innerText(),/Could not load R-12/)
  assert.equal(await get('.or-evidence p').count(),0)
  await quantities('01',[16,12,16])
  await act('Source documents')
  await page.keyboard.press('Escape')
  assert.match(await evidence.innerText(),/Could not load R-12/)
  await act('Retry receipt')
  assert(await focused(cable))
  assert.match(await evidence.innerText(),/12 cables posted on R-12/)
  if (ux) {
    await act('All items')
    assert.equal(await get('[data-line]').count(),2)
    assert.match(await evidence.innerText(),/Line 01/)
    await act('Only exceptions')
  }
  await act('Close receipt')
  assert(await focused(cable))
  await quantities('01',[16,12,16])
  await act('Load later delivery')
  if (ux) {
    assert.equal(await get('[data-line]').count(),0)
    assert.match(await get('.or-empty').innerText(),/All quantities match/)
    await act('All items')
  }
  await quantities('01',[16,16,16])
  await act('Inspect cables')
  await act('R-19 · 4 units')
  assert.match(await evidence.innerText(),/4 cables posted on R-19/)
  if (ux) assert.match(await get('.or-sum').innerText(),/R-12 \(12\) \+ R-19 \(4\) = 16 received/)
  if (width===390&&!gallery) for (const w of [861,860,741,740,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('R-12 · 12 units')
  await act('Fail next receipt lookup')
  await act('R-19 · 4 units')
  assert.match(await evidence.innerText(),/Could not load R-19/)
  await quantities('01',[16,16,16])
  await act('Retry receipt')
  assert.match(await evidence.innerText(),/4 cables posted on R-19/)
  await page.keyboard.press('Escape')
  assert(await focused(cable))
  await act('Return to first delivery')
  assert.equal(await evidence.count(),0)
  await quantities('01',[16,12,16])
  await get(cable).press('Enter')
  assert.equal(await get('.or-evidence h4').innerText(),'Receipt R-12')
  assert.equal(await get('[data-ref]').count(),0)
})

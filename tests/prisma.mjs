import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'prisma',selector:'.pr-canvas',controls:'button,.pr-card,.pr-cap,.pr-query,pre,.pr-graph,.pr-path,dd',
  guide:'Model fields',back:'Back to records',entries:['Identifier','Manager','Reports'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const names = ['Kai #117','Morgan #302','Kai #541']
  async function depth(n) {
    assert.equal(await get('[data-current]').innerText(),names[n-1])
    assert.equal(await get('.pr-query pre').textContent(),'user'+'.manager'.repeat(n))
    if (ux) {
      assert.equal(await get('.pr-path li').count(),n)
      assert.equal(await get('[aria-current=step]').innerText(),'Depth '+n+' · '+names[n-1])
    }
    await fits()
  }
  if (ux) await act('Trace record IDs')
  await depth(1)
  await act('Direct reports (2)')
  assert.deepEqual(await get('.pr-details li').allInnerTexts(),['Billy #24 · Support','Kai #541 · Regional planning'])
  await act('Simulate missing record')
  assert.match(await get('[role=alert]').innerText(),/managerId 302/)
  assert.equal(await get('[data-follow]').count(),0)
  await depth(1)
  await act('Restore record')
  assert(await focused('[data-follow]'))
  await act('Hide reports')
  await act('Follow manager')
  assert(await focused('[data-current]'))
  await depth(2)
  if (ux) assert.match(await get('.pr-warning').innerText(),/#117 and #541/)
  await act('Simulate missing record')
  await act('Model fields')
  await page.keyboard.press('Escape')
  assert.match(await get('[role=alert]').innerText(),/managerId 541/)
  await act('Back to Kai')
  assert.equal(await get('[role=alert]').count(),0)
  await depth(1)
  await get('[data-follow]').press('Enter')
  await act('Follow manager')
  await depth(3)
  assert.equal(await get('[data-follow]').count(),0)
  assert.match(await get('[role=status]').innerText(),/Already visited Kai #117/)
  await act('Direct reports (1)')
  assert.match(await get('.pr-details ul').innerText(),/Morgan #302/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-reports]'))
  if (!gallery&&width===390) {
    for (const w of [821,820,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  await act('Back to Morgan')
  await depth(2)
  await act('Follow manager')
  await act('Return to Kai #117')
  await depth(1)
  if (ux) {
    await act('Follow manager')
    await act('Follow manager')
    await act('Depth 2 · Morgan #302')
    await depth(2)
    await act('Depth 1 · Kai #117')
    await depth(1)
    await act('Hide ID path')
    await act('Trace record IDs')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await get('.pr-path').count(),0)
  }
})

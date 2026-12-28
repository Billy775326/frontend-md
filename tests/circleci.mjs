import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'circleci',selector:'.cc-history',controls:'button,.cc-row,.cc-log,pre,.cc-attempts',
  guide:'Test context',back:'Back to history',entries:['Suite','Commit','Assertion'],
},async ({page,get,act,focused,fits,gallery,ux,width})=>{
  const button = i=>'[data-attempt="'+(i-1)+'"]'
  const selected = async (i,result,commit='20dc')=>{
    assert.equal(await get(button(i)).getAttribute('aria-pressed'),'true')
    assert.equal(await get('.cc-diagnostics [role=status]').innerText(),'Attempt '+i+' '+result)
    const output = await get('.cc-log pre').last().textContent()
    assert(output.includes('run '+commit+'-'+i))
    assert(output.includes({running:'Waiting for the test runner',failed:'Timeout waiting for order summary',passed:'Assertion passed',cancelled:'cancelled before assertion'}[result]))
    await fits()
  }
  await selected(1,'failed')
  const failure = await get('pre').textContent()
  if (ux) {
    await act('Pin first log')
    assert(await focused('[data-alternate]'))
    assert.equal(await get('[data-log=pinned] pre').textContent(),failure)
    await act('Unpin log')
    await get('[data-alternate]').press('Enter')
  }
  await act('Hold next retry')
  await act('Use immediate result')
  await act('Hold next retry')
  await act('Run again')
  assert(await focused(button(2)))
  await selected(2,'running')
  assert(await get('[data-retry]').isDisabled())
  await get('[data-retry]').evaluate(el=>el.click())
  assert.equal(await get('[data-attempt]').count(),2)
  await act('View first attempt')
  await selected(1,'failed')
  await act('View attempt 2')
  await act('Commit 4ca1')
  await selected(1,'failed','4ca1')
  assert.equal(await get('[data-log=pinned]').count(),0)
  assert.equal(await get('[data-attempt]').count(),1)
  await act('Run again')
  await selected(2,'passed','4ca1')
  await act('Commit 20dc')
  await selected(2,'running')
  await act('Test context')
  await page.keyboard.press('Escape')
  assert(await get('[data-retry]').isDisabled())
  await act('Finish passed')
  assert(await focused(button(2)))
  await selected(2,'passed')
  if (ux) {
    assert.equal(await get('[data-log=pinned] pre').textContent(),failure)
    assert.match(await get('.decision-note').innerText(),/Mixed results on 20dc/)
    if (gallery) {
      await page.click('#before')
      assert.equal(await get('[data-log=pinned]').count(),0)
      await page.click('#after')
      assert.equal(await get('[data-log=pinned] pre').textContent(),failure)
    }
    if (width===390&&!gallery) for (const w of [791,790,501,500,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
    await get(button(2)).press('Escape')
    assert(await focused('[data-alternate]'))
    assert.match(await get('.cc-evidence').innerText(),/20dc-1/)
  }
  await get(button(2)).press('Home')
  await selected(1,'failed')
  await page.keyboard.press('ArrowDown')
  await selected(2,'passed')
  await page.keyboard.press('ArrowUp')
  await selected(1,'failed')
  await page.keyboard.press('End')
  await selected(2,'passed')
  await act('Hold next retry')
  await act('Run again')
  await act('Finish failed')
  assert(await focused(button(3)))
  await selected(3,'failed')
  await act('Hold next retry')
  await act('Run again')
  await act('Cancel retry')
  await selected(4,'cancelled')
  assert.match(await get('.cc-commits').innerText(),/2 failed · 1 passed/)
  await act('Run again')
  await selected(5,'passed')
  await act('View first attempt')
  assert.equal(await get('pre').textContent(),failure)
  await act('Commit 4ca1')
  assert.equal(await get('[data-attempt]').count(),2)
  await selected(2,'passed','4ca1')
})

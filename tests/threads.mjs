import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'threads',selector:'.river-thread',guide:'Conversation details',back:'Back to conversation',
  entries:['Original post','Location','Participants'],
  controls:'.river-column,.river-post,.river-actions,.decision-note,button,dialog,#river-sent',
},async ({page,get,hit,act,focused,fits,ux,touch,gallery})=>{
  const like = async name=>{
    const button = get('[data-like='+name+']')
    const count = Number(await button.textContent())
    for (const active of [true,false]) {
      await act('Like '+name+'’s post')
      assert.equal(await button.getAttribute('aria-pressed'),String(active))
      assert.equal(Number(await button.textContent()),count+Number(active))
    }
  }
  for (const escape of [false,true]) {
    await act('View footbridge photo')
    assert(await focused('[data-close]'))
    await fits()
    if (escape) await page.keyboard.press('Escape')
    else await act('Close photo')
    await get('[data-photo]:focus').waitFor()
  }
  await like('Eli')
  await like('Robin')
  const draft = get('textarea')
  const value = 'Is this the <west> bridge?\n'+'Trail'.repeat(23)
  const caret = ()=>draft.evaluate(t=>[t.selectionStart,t.selectionEnd])
  if (ux) {
    await act('Reply to Robin')
    await draft.fill('   ')
    assert(await get('[data-post]').isDisabled())
    await draft.fill(value)
    await draft.evaluate(t=>t.setSelectionRange(3,8))
  }
  const y = ()=>get('[data-author=Robin]').evaluate(el=>el.getBoundingClientRect().top)
  const toggle = async expanded=>{
    const button = get('[data-earlier]')
    await button.scrollIntoViewIfNeeded()
    const start = await y()
    await act(expanded?'Show earlier replies':'Hide earlier replies')
    assert.equal(await get('#river-history').isVisible(),expanded)
    assert.equal(await button.getAttribute('aria-expanded'),String(expanded))
    if (ux) {
      const end = await y()
      assert(Math.abs(start-end)<2,'Robin moved from '+start+' to '+end)
      assert.deepEqual(await caret(),[3,8])
      assert.equal(await draft.inputValue(),value)
    }
    await fits()
  }
  await toggle(true)
  if (ux) {
    await hit(get('[data-original]'))
    assert(await focused('[data-return]'))
    await act('Go to Robin’s reply')
    assert(await focused('[data-original]'))
    assert.deepEqual(await caret(),[3,8])
  }
  await like('Nora')
  await like('Lee')
  await toggle(false)
  if (!ux) return
  await draft.focus()
  await page.keyboard.press('Escape')
  assert(await focused('[data-alternate]'))
  assert(!await draft.isVisible())
  await act('Reply to Robin')
  assert.deepEqual(await caret(),[3,8])
  await act('Simulate removal')
  assert.match(await get('#river-hint').innerText(),/unavailable/)
  assert(await get('[data-post]').isDisabled())
  await get('[data-post]').dispatchEvent('click')
  assert.equal(await get('#river-sent').innerText(),'')
  await act('Hide reply')
  if (gallery) {
    await page.click('#before')
    assert.equal(await get('[data-author=Robin] .river-body').innerText(),'Post unavailable')
    await page.click('#after')
  }
  await act('Reply to Robin')
  assert.equal(await draft.inputValue(),value)
  assert(await get('[data-post]').isDisabled())
  await act('Restore post')
  if (touch) await act('Post locally')
  else await get('[data-post]').press('Enter')
  assert.equal(await get('#river-sent div').count(),1)
  assert.equal(await get('#river-sent div').evaluate(el=>el.lastChild.textContent),value)
  assert(await focused('[data-alternate]'))
  await act('Reply to Robin')
  assert.equal(await draft.inputValue(),'')
  assert(await get('[data-post]').isDisabled())
  await act('Hide reply')
})

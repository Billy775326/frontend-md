import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'basecamp',selector:'.bc-book',controls:'button,.bc-sheet,.bc-actions,.bc-date,pre,.bc-answer',
  guide:'Team updates',back:'Back to check-ins',entries:['Delivery','Design','Planning'],
},async ({page,get,act,focused,fits,ux,gallery,width})=>{
  const current = get('[data-weekly="8"]')
  const past = get('[data-weekly="1"]')
  const note = 'Private notes <for> the next review.'
  const old = 'The onboarding walkthrough is ready for review.'
  if (ux) await act('Draft May 8 reply')
  await current.fill('  ')
  assert(await get('[data-send="8"]').isDisabled())
  await current.fill(note)
  if (ux) {
    await act('Hide May 8 draft')
    assert.equal(await current.count(),0)
    await act('Draft May 8 reply')
    assert.equal(await current.inputValue(),note)
  }
  await act('Fail next reply for May 1')
  await act('Use normal reply for May 1')
  await act('Fail next reply for May 1')
  await act('Reply to May 1')
  assert(await focused('[data-weekly="1"]'))
  assert.match(await get('#bc-msg-1').innerText(),/Retry for May 1/)
  assert.equal(await past.inputValue(),old)
  assert.equal(await current.inputValue(),note)
  await page.emulateMedia({colorScheme:'dark'})
  assert.equal(await get('mark').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(93, 65, 134)')
  await fits()
  await act('Team updates')
  await page.keyboard.press('Escape')
  await act('Retry May 1')
  assert.match(await get('[data-week="8"]').innerText(),/May 8 · Unanswered/)
  assert.equal(await get('.bc-answer').innerText(),old)
  if (ux) {
    await act('Show team view')
    assert.equal(await get('textarea').count(),0)
    assert.equal(await get('.bc-answer').innerText(),old)
    assert.doesNotMatch(await get('[data-week="8"]').innerText(),/Private notes/)
    await page.keyboard.press('Escape')
    assert(await focused('[data-team]'))
  }
  await act('Undo reply')
  assert(await focused('[data-weekly="1"]'))
  assert.equal(await past.inputValue(),old)
  assert.equal(await current.inputValue(),note)
  await act('Fail next reply for May 8')
  await act('Reply to May 8')
  assert(await focused('[data-weekly="8"]'))
  if (ux) {
    await act('Show team view')
    assert.equal(await get('.bc-answer,textarea').count(),0)
    assert.doesNotMatch(await get('.bc-journal').innerText(),/failed|Private notes|onboarding walkthrough/)
    await act('Back to my drafts')
  }
  await act('Retry May 8')
  assert.equal(await get('.bc-answer').innerText(),note)
  assert.equal(await past.inputValue(),old)
  if (width===390&&!gallery) for (const w of [521,520,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Undo May 8 reply')
  await page.emulateMedia({colorScheme:'light'})
  assert.equal(await get('mark').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 220, 116)')
  if (ux) {
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    await get('[data-alternate]').press('Enter')
  }
  assert.equal(await current.inputValue(),note)
})

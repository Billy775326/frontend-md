import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'theverge',selector:'.signal-feed',guide:'More stories',back:'Back to edition',
  entries:['Photography','Hardware','Archive'],
  controls:'button,.signal-copy,.brandbar,.decision-note,.signal-grid,dialog,li,h2,h3',
},async ({page,get,hit,act,focused,fits,ux,touch})=>{
  const title = 'A pocket computer returns'
  const pocket = '[data-story=pocket]'
  const stream = async times=>assert.deepEqual(await get('ol time').allTextContents(),times)
  const open = async name=>{
    await act(name)
    assert.equal(await get('dialog h3').innerText(),name)
    assert(await focused('[data-close]'))
    await fits()
  }
  await stream(['09:36','09:18','08:35'])
  if (ux) {
    await act('Save 09:18 story')
    await act('Save 08:35 story')
    await act('Save 10:42 story')
    await act('Save 09:36 story')
    await act('Remove 09:36 story')
    await act('Saved · 09:18 — '+title)
    assert(await focused(pocket))
  }
  await open('A radio you tune by touch')
  await hit(get('[data-queue]'))
  await act('Cancel update')
  await page.keyboard.press('Escape')
  await get('dialog').waitFor({state:'hidden'})
  await get('ol [data-story=radio]:focus').waitFor()
  await stream(['09:36','09:18','08:35'])
  await open(title)
  await hit(get('[data-queue]'))
  assert.match(await get('dialog [role=status]').innerText(),/on return/)
  await act('Back to feed')
  await get('.signal-lead [data-story=pocket]:focus').waitFor()
  await stream(['10:42','09:36'])
  assert.match(await get('.signal-lead .signal-meta').textContent(),/09:18 .*Read/)
  if (ux) {
    assert.equal(await get('[data-alternate]').getAttribute('aria-pressed'),'true')
    assert.match(await get('.decision-note').innerText(),/Inside a darkroom on wheels · 08:35 · Unavailable/)
    await act('Remove 08:35 story')
    assert(await focused('[data-refresh]'))
    await act('Remove 10:42 story')
    await act('Saved · 09:18 — '+title)
    assert(await focused('.signal-lead '+pocket))
  }
  if (ux) {
    await open(title)
    await hit(get('[data-queue]'))
    await act('Back to feed')
    await get('ol [data-story=pocket]:focus').waitFor()
    await act('Refresh lead')
  }
  if (touch) await act('Older lead')
  else await get('[data-refresh]').press('Enter')
  assert(await focused('[data-refresh]'))
  await open('Inside a darkroom on wheels')
  await hit(get('[data-queue]'))
  await page.keyboard.press('Escape')
  await get('[data-refresh]:focus').waitFor()
  assert.match(await get('.signal-tools').innerText(),/unavailable/)
  await act('Older lead')
  await open('A different view from orbit')
  await act('Back to feed')
  await get('[data-story=orbit]:focus').waitFor()
  if (ux) {
    await act('Saved · 09:18 — '+title)
    assert(await focused('ol '+pocket))
    await act('Remove saved story')
    assert.equal(await get('.decision-note').innerText(),'Reading list (0)')
  }
  await act('Refresh lead')
  await act('Older lead')
  await stream(['09:36','09:18','08:35'])
})

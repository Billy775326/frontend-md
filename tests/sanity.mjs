import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'sanity',selector:'.sa-studio',controls:'button,.sa-article,.sa-actions,.sa-reader,.sa-editor,pre,h4',
  guide:'Document',back:'Back to editor',entries:['Language','Destination','Publishing'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const headline = get('[data-edit=title]')
  const summary = get('[data-edit=intro]')
  const review = get('[data-review]')
  async function preview(version,title) {
    assert.equal(await get('[data-version]').innerText(),'v'+version)
    assert.equal(await get('h4').innerText(),title)
    await fits()
  }
  if (ux) {
    await act('Trace requests')
    await act('Mark reviewed')
    await act('Undo review')
    await act('Mark reviewed')
  }
  await headline.fill(' ')
  assert(await get('[data-request]').isDisabled())
  assert.equal(await headline.getAttribute('aria-invalid'),'true')
  if (ux) assert(await review.isDisabled())
  await headline.fill('Seoul by night')
  await act('Request preview')
  assert(await focused('[data-finish]'))
  assert(await get('[data-request]').isDisabled())
  await headline.fill('A night on the Han')
  await summary.fill('Notes <from> the bridge & riverbank.')
  await act('Request preview')
  await act('Fail newest')
  assert(await focused('[data-request]'))
  await act('Receive late preview')
  await act('Receive late preview')
  await preview(18,'A guide to Seoul')
  assert.equal(await get('[data-progress]').innerText(),'Preview v20 failed')
  if (ux) {
    assert(await review.isDisabled())
    assert.match(await get('pre').innerText(),/v20 → failed\nv17 → discarded\nv19 → discarded/)
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    await act('Trace requests')
  }
  await act('Document')
  await page.keyboard.press('Escape')
  assert.equal(await headline.inputValue(),'A night on the Han')
  await act('Retry preview')
  await act('Receive newest')
  await preview(20,'A night on the Han')
  assert.equal(await get('.sa-article p').innerText(),'Notes <from> the bridge & riverbank.')
  if (ux) {
    assert(await focused('[data-review]'))
    await act('Mark reviewed')
    await act('Close trace')
  }
  await act('Replay')
  await act('Receive late preview')
  await preview(20,'A night on the Han')
  if (ux) assert.equal(await review.innerText(),'Undo review')
  await headline.fill('The old gates')
  await act('Request preview')
  const longTitle = 'Seoul'.repeat(19)
  await headline.fill(longTitle)
  await act('Request preview')
  await act('Receive newest')
  await act('Receive late preview')
  await preview(22,longTitle)
  if (width===390&&!gallery) {
    for (const w of [851,850,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
  }
  if (width===1280&&!gallery&&ux) {
    for (let i=1;i<=6;i++) {
      await headline.fill('Guide '+i)
      await act('Request preview')
    }
    await headline.fill('A final edition')
    assert(await get('[data-request]').isDisabled())
    await act('Receive late preview')
    await act('Request preview')
    await act('Receive newest')
    await preview(29,'A final edition')
    await act('Trace requests')
    assert.equal((await get('pre').innerText()).split('\n').length,12)
  }
})

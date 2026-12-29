import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'clay',selector:'.cy-desk',controls:'button,.cy-owner,.cy-source,.cy-fields,.cy-pair,.cy-choices,.cy-result,.cy-row',
  guide:'Merge policy',back:'Back to review',entries:['Existing data','Supplier','Missing fields'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const save = get('[data-save]')
  const values = get('.cy-result b')
  const sources = get('.cy-result small')
  assert(await save.isDisabled())
  await act('Leave empty')
  await act('Use 32')
  if (ux) {
    await act('Conflicts only')
    assert.equal(await get('.cy-pair').count(),1)
    await act('All fields')
    await act('Conflicts only')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    await act('Conflicts only')
  }
  await act('Keep original city')
  if (ux) {
    assert.deepEqual(await values.allTextContents(),['Porto','32'])
    assert.deepEqual(await sources.allTextContents(),['Account owner','Supplier'])
  }
  await act('Review again')
  assert(await save.isDisabled())
  assert(await focused('[data-original]'))
  await act('Use Lisbon')
  if (ux) assert.deepEqual(await values.allTextContents(),['Lisbon','32'])
  await act('Review again')
  await act('Keep original city')
  await act('Update supplier')
  assert.match(await get('[role=alert]').innerText(),/32 to 38/)
  assert(await focused('[data-size=use]'))
  assert(await save.isDisabled())
  assert.equal(await get('[data-size][aria-pressed=true]').count(),0)
  if (ux) assert.deepEqual(await values.allTextContents(),['Porto','Undecided'])
  await act('Use 38')
  await act('Fail next merge')
  await act('Allow merge')
  await act('Fail next merge')
  await act('Apply review')
  assert(await focused('[data-save]'))
  assert.match(await get('[role=alert]').innerText(),/Nothing was saved/)
  assert.equal(await get('.cy-recap').count(),0)
  await act('Merge policy')
  await page.keyboard.press('Escape')
  if (ux) assert.deepEqual(await values.allTextContents(),['Porto','38'])
  if (width===390&&!gallery) for (const w of [891,890,651,650,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Retry merge')
  assert(await focused('.cy-recap h3'))
  assert.deepEqual(await values.allTextContents(),['Porto','38'])
  assert.deepEqual(await sources.allTextContents(),['Account owner','Supplier'])
  assert.equal(await save.count(),0)
  await fits()
  await act('Reset example')
  await act('Leave empty')
  await act('Use Lisbon')
  await act('Apply review')
  assert.deepEqual(await values.allTextContents(),['Lisbon','Missing'])
  assert.deepEqual(await sources.allTextContents(),['Supplier','Leave empty'])
})

import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'renault',selector:'.city-packs',guide:'Package details',back:'Back to packages',entries:['Sport','Touring','Fitment'],
  controls:'button,.city-current,.city-options,.city-review,dl,#city-wheels,.city-offer',
},async ({page,get,act,focused,fits,ux})=>{
  const current = async expected=>assert.match(await get('.city-current').innerText(),expected)
  await act('Choose touring')
  assert(await focused('[data-cancel]'))
  if (ux) {
    await act('Compare wheel sets')
    assert.deepEqual(await get('#city-wheels strong').allTextContents(),['Sport · Installed','Touring · Proposed'])
    assert.deepEqual(await get('dd').allTextContents(),['Sport · 19 in','Touring · 17 in'])
  }
  await fits()
  await act('Cancel replacement')
  await current(/Sport/)
  assert(await focused('[data-choose]'))
  await act('Choose touring')
  await act('Refresh quote')
  assert(await get('[data-confirm]').isDisabled())
  assert.match(await get('[role=alert]').innerText(),/€240 to €265/)
  await fits()
  await current(/Sport/)
  await act('Review €265 quote')
  assert(await focused('[data-confirm]'))
  await current(/Sport/)
  await act('Confirm replacement')
  assert.match(await get('[role=status]').innerText(),/Applied Touring · 17 in · €265/)
  if (ux) {
    assert.deepEqual(await get('#city-wheels strong').allTextContents(),['Touring · Installed','Sport · Proposed'])
    await act('Hide comparison')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(!(await get('#city-wheels').isVisible()))
  }
  await act('Choose sport')
  await page.keyboard.press('Escape')
  await current(/Touring/)
  assert(await focused('[data-choose]'))
  await act('Choose sport')
  await act('Confirm replacement')
  await current(/Sport/)
  assert.match(await get('[role=status]').innerText(),/Applied Sport · 19 in · €0/)
  await act('Choose touring')
  assert.match(await get('.city-review').innerText(),/€265/)
  await act('Cancel replacement')
  await current(/Sport/)
})

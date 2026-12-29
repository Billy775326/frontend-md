import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'notion',selector:'.nt-book',controls:'button,.nt-paper,.nt-notes,.nt-children,.nt-proposal,.nt-owner,.nt-tools,label,textarea',
  guide:'Document outline',back:'Back to handbook',entries:['Planning','Launch','Ownership'],
},async ({page,get,act,hit,focused,fits,ux,width,gallery})=>{
  const checklist = get('[data-note="0"]')
  const dates = get('[data-note="1"]')
  const edit = 'Review <launch>\n'+'A'.repeat(98)
  const changed = 'June 5 · New preview date'
  const check = get('[data-check="0"]')
  const rollout = get('[data-check="1"]')
  const hierarchy = async nested=>{
    assert.equal(await get('.nt-outline>.nt-launch').count(),nested?0:1)
    assert.equal(await get('.nt-planning>.nt-children>.nt-launch').count(),nested?1:0)
    assert.equal(await get('.nt-launch').count(),1)
    assert.deepEqual(await get('.nt-notes label').allTextContents(),['Checklist','Rollout dates'])
    assert.match(await get('.decision-note').innerText(),nested?/level 2/:/level 1/)
  }
  await hierarchy(false)
  await checklist.fill(edit)
  await hit(check)
  assert.equal(await check.isChecked(),false)
  if (ux) {
    await act('Preview hierarchy')
    assert.deepEqual(await get('.nt-proposal li').allTextContents(),['Checklist · Open','Rollout dates · Open'])
    await act('Close hierarchy')
    await act('Preview hierarchy')
  }
  await act('Lock Planning')
  assert(await get('[data-move]').isDisabled())
  await get('[data-fold=launch]').press('Control+BracketRight')
  await hierarchy(false)
  await act('Unlock Planning')
  await act('Collapse Planning')
  await act('Indent launch')
  assert(await focused('[data-title]'))
  await hierarchy(true)
  assert.equal(await checklist.inputValue(),edit)
  if (ux) {
    assert.match(await get('.nt-proposal').innerText(),/Applied · Planning \/ Launch/)
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await get('.nt-proposal').count(),0)
  }
  await dates.fill(changed)
  await hit(rollout)
  await act('Collapse Launch')
  assert.equal(await get('textarea').count(),0)
  await act('Expand Launch')
  await act('Collapse Planning')
  assert.equal(await get('.nt-launch').count(),0)
  await act('Expand Planning')
  await hierarchy(true)
  assert.equal(await dates.inputValue(),changed)
  assert(await rollout.isChecked())
  await act('Lock Planning')
  await get('[data-fold=launch]').press('Control+BracketLeft')
  await hierarchy(true)
  await act('Unlock Planning')
  if (width===390&&!gallery) for (const w of [661,660,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Undo indent')
  assert(await focused('[data-title]'))
  await hierarchy(false)
  assert.equal(await checklist.inputValue(),edit)
  assert.equal(await dates.inputValue(),changed)
  assert.equal(await check.isChecked(),false)
  assert(await rollout.isChecked())
  await page.keyboard.press('Control+BracketRight')
  await hierarchy(true)
  await page.keyboard.press('Control+BracketLeft')
  await hierarchy(false)
  await act('Document outline')
  await page.keyboard.press('Escape')
  assert.equal(await dates.inputValue(),changed)
})

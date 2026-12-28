import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'netlify',selector:'.nf-builds',controls:'button,a,.nf-editor,.nf-stage,.nf-journal,.nf-bar',
  guide:'Build context',back:'Back to previews',entries:['Source','Pinned preview','Publishing'],
},async ({page,get,act,hit,focused,fits,ux,gallery,width})=>{
  const field = get('#nf-text')
  const save = get('[data-save]')
  const first = 'Check caption <em>before</em> the morning crossing.'
  async function preview(id) {
    const [tab] = await Promise.all([page.waitForEvent('popup'),hit(get('[data-open]'))])
    await tab.waitForLoadState()
    assert.match(tab.url(),/^blob:/)
    assert.equal(await tab.title(),'Field notes · Build '+id)
    assert.equal(await tab.locator('h1').innerText(),'Journal · Build '+id)
    assert.equal(await tab.evaluate(()=>window.opener),null)
    assert(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    return tab
  }
  if (ux) {
    await act('Annotate build 41')
    assert(await focused('[data-alternate]'))
  }
  await field.fill('   ')
  assert(await save.isDisabled())
  await field.fill(first)
  if (ux) {
    await field.press('Escape')
    assert(await focused('[data-alternate]'))
    await get('[data-alternate]').press('Enter')
  }
  const original = await preview(41)
  await page.bringToFront()
  await act('Finish newer build')
  assert.equal(await field.inputValue(),first)
  assert.equal(await get('h3').innerText(),'Pinned · Build 41')
  assert.match(await get('.nf-status').innerText(),/Build 42 ready/)
  await act('Build context')
  await page.keyboard.press('Escape')
  assert.equal(await field.inputValue(),first)
  await act('Switch to build 42')
  assert.equal(await field.inputValue(),'')
  assert(await save.isDisabled())
  if (ux) assert.match(await get('.decision-note').innerText(),/Unsaved draft on #41/)
  assert.match(await original.locator('main').innerText(),/A morning crossing/)
  assert(!(await original.locator('main').innerText()).includes(first))
  await original.close()
  const newer = await preview(42)
  assert.match(await newer.locator('main').innerText(),/The last ferry/)
  await newer.close()
  await page.bringToFront()
  await field.fill('Clarify the last departure.')
  await act('Save note for #42')
  assert(await focused('#nf-text'))
  await field.fill('A different draft')
  await act('Revert draft')
  assert.equal(await field.inputValue(),'Clarify the last departure.')
  await act('Undo revert')
  assert.equal(await field.inputValue(),'A different draft')
  await act('Switch to build 41')
  assert.equal(await field.inputValue(),first)
  await act('Expire preview')
  assert.equal(await get('[data-open],.nf-journal').count(),0)
  assert(await save.isDisabled())
  assert.equal(await field.inputValue(),first)
  await act('Switch to build 42')
  assert.equal(await field.inputValue(),'A different draft')
  await act('Switch to build 41')
  assert(await save.isDisabled())
  await act('Restore preview')
  await act('Save note for #41')
  assert(await save.isDisabled())
  await act('Replay build')
  assert.equal(await get('[data-switch]').count(),0)
  assert.equal(await field.inputValue(),first)
  assert.equal(await get('em').count(),0)
  await field.fill('A'.repeat(300))
  assert.equal((await field.inputValue()).length,280)
  await fits()
  if (ux&&gallery) {
    await page.click('#before')
    await page.click('#after')
    assert.equal((await field.inputValue()).length,280)
  }
  if (ux&&!gallery&&width===390) for (const w of [641,640,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Revert draft')
  assert.equal(await field.inputValue(),first)
  await act('Finish newer build')
  await act('Switch to build 42')
  if (ux) {
    await act('Hide review note')
    await act('Annotate build 42')
  }
  assert.equal(await field.inputValue(),'A different draft')
})

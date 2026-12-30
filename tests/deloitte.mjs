import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'deloitte',selector:'.practice-directory',guide:'Engagement',back:'Back to directory',
  entries:['Industry','Service','Region'],
  controls:'.practice-filter,.practice-choices,.practice-draft,.decision-note,button,dialog,h3,.practice-recipient',
},async ({page,get,hit,act,focused,fits,touch,ux})=>{
  const toggle = i=>get('[data-filter="'+i+'"]')
  const choose = async (i,value)=>{
    await hit(toggle(i))
    const choices = get('#practice-'+i)
    assert(await choices.isVisible())
    assert.equal(await toggle(i).getAttribute('aria-expanded'),'true')
    assert(await focused('#practice-'+i+' [aria-pressed=true]'))
    await fits()
    await act(value)
    assert(!await choices.isVisible())
    assert.equal(await toggle(i).getAttribute('aria-expanded'),'false')
    assert(await focused('[data-filter="'+i+'"]'))
  }
  for (let i=0;i<3;i++) {
    await hit(toggle(i))
    await page.keyboard.press('End')
    assert(await focused('#practice-'+i+' button:last-child'))
    await page.keyboard.press('ArrowDown')
    assert(await focused('#practice-'+i+' button:first-child'))
    await page.keyboard.press('Escape')
    assert(await focused('[data-filter="'+i+'"]'))
    await hit(toggle(i))
    await hit(get('h2'))
    assert(!await get('#practice-'+i).isVisible())
    await hit(toggle(i))
    await hit(toggle(i))
    assert(!await get('#practice-'+i).isVisible())
  }
  await act('Start inquiry')
  if (ux) assert.match(await get('.decision-note').innerText(),/Energy → North → Operations/)
  const topic = get('input')
  const body = get('textarea')
  await topic.fill('  ')
  await act('Review inquiry')
  assert(await focused('input'))
  assert.equal(await topic.getAttribute('aria-invalid'),'true')
  await topic.fill('Summer capacity')
  const question = '<Test>\n'+'Capacity'.repeat(20)
  await body.fill(question)
  await choose(0,'Retail')
  await choose(2,'Risk')
  assert(await get('[data-review]').isDisabled())
  assert.equal(await get('.practice-recipient h3').innerText(),'No matching specialist')
  await act('Back to matches')
  assert(await get('[data-start]').isDisabled())
  await choose(1,'South')
  await act('Start inquiry')
  assert.equal(await topic.inputValue(),'Summer capacity')
  assert.equal(await body.inputValue(),question)
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/Retail → South → Risk · Assigned to Kim Stone/)
    assert.match(await get('[data-result]').innerText(),/Sam Ives to Kim Stone/)
    await act('Close routing')
    await act('Check routing')
    assert.equal(await body.inputValue(),question)
  }
  for (const dismiss of ['Keep editing','Escape','Save draft']) {
    await act('Review inquiry')
    assert(await focused('[data-edit]'))
    assert.equal(await get('[data-destination]').innerText(),'Kim Stone · Retail / South / Risk')
    assert.equal(await get('[data-question]').textContent(),question)
    await fits()
    if (dismiss==='Escape') await page.keyboard.press('Escape')
    else await act(dismiss)
    await get('[data-review]:focus').waitFor()
  }
  assert.match(await get('[data-result]').innerText(),/saved for Kim Stone · Not sent/)
  await choose(0,'Energy')
  await choose(1,'North')
  await choose(2,'Operations')
  assert.doesNotMatch(await get('[data-result]').innerText(),/saved for/)
  assert.equal(await get('.practice-recipient h3').innerText(),'Sam Ives')
  await act('Back to matches')
  if (!touch) {
    await toggle(1).press('Enter')
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press('Enter')
    assert.equal(await get('.practice-recipient h3').innerText(),'Jean Lee')
  }
})

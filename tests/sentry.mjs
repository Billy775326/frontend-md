import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'sentry',selector:'.se-night',controls:'button,.se-stack,.se-board,.se-row,.se-detail,pre,.se-impact',
  guide:'Tracking window',back:'Back to issues',entries:['Period','Events','Users'],
},async ({page,get,hit,act,focused,fits,ux,width,gallery})=>{
  const issue = id=>hit(get('[data-issue="'+id+'"]'))
  const selection = get('[data-issue][aria-pressed=true]')
  const detail = get('.se-detail')
  const ids = ()=>get('[data-issue]').evaluateAll(nodes=>nodes.map(n=>n.dataset.issue))
  async function check(id,stack) {
    assert.equal(await selection.getAttribute('data-issue'),id)
    assert.match(await detail.innerText(),stack)
    await fits()
  }
  await check('login',/auth.ts:87/)
  assert.deepEqual(await ids(),['login','search','upload'])
  if (ux) {
    await act('Compare impact')
    assert.deepEqual(await get('.se-impact b').allInnerTexts(),['Login · 420 events','Upload · 42 users'])
    const meters = get('[data-active=true] i')
    const sizes = await meters.evaluateAll(nodes=>nodes.map(n=>parseFloat(n.style.width)))
    assert.equal(sizes[0],100)
    assert(Math.abs(sizes[1]-100*6/42)<.01)
  }
  await get('[data-sort]').press('Enter')
  assert(await focused('[data-sort]'))
  assert.deepEqual(await ids(),['upload','search','login'])
  await check('login',/Event E01/)
  assert.equal(await get('[data-issue=upload] small').evaluate(el=>getComputedStyle(el).color),'rgb(86, 73, 105)')
  await act('Refresh without Login')
  assert.equal(await selection.count(),0)
  assert.match(await detail.innerText(),/Historical stack/)
  if (ux) assert.deepEqual(await get('.se-impact b').allInnerTexts(),['Search · 74 events','Upload · 42 users'])
  await act('Tracking window')
  await page.keyboard.press('Escape')
  assert.match(await detail.innerText(),/auth.ts:87/)
  await act('Restore Login')
  await check('login',/Selected issue · WEB-24/)
  await issue('search')
  await check('search',/search.ts:38/)
  await issue('upload')
  await act('Split Upload')
  assert.equal(await get('pre').count(),0)
  assert(await focused('[data-event=timeout]'))
  await act('Sort by events')
  await fits()
  assert.equal(await selection.count(),0)
  if (ux) assert.deepEqual(await get('.se-impact b').allInnerTexts(),['Login · 420 events','Timeout · 27 users'])
  await act('E28 · Format')
  await check('format',/type.ts:20/)
  await act('Merge Upload')
  assert.match(await detail.innerText(),/Historical stack/)
  await issue('upload')
  await act('Split Upload')
  await act('E12 · Timeout')
  await check('timeout',/Event E12/)
  await issue('format')
  await check('format',/Event E28/)
  await issue('timeout')
  await act('Sort by users')
  await check('timeout',/WEB-32/)
  if (width===390&&!gallery) for (const w of [681,680,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await issue('login')
  await act('Merge Upload')
  await act('Sort by events')
  await check('login',/auth.ts:87/)
  if (ux) {
    await act('Close impact')
    await act('Compare impact')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    assert.equal(await get('.se-impact').count(),0)
  }
})

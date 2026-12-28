import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'hashicorp',selector:'.hc-plan',controls:'button,.hc-line,.hc-tools,.hc-summary,.hc-review,code',
  guide:'Workspace',back:'Back to plan',entries:['Region','Network','Storage'],
},async ({page,get,act,focused,fits,gallery,ux,width})=>{
  const summary = get('.hc-summary')
  const resources = get('[data-change] code')
  async function scope(env,id,total,remove) {
    assert.equal(await get('.hc-summary strong').innerText(),env+' / Plan '+id)
    assert((await summary.innerText()).includes(total+' changes · '+remove+' to delete'))
    assert.equal(await get('[aria-pressed=true]').innerText(),env)
    if (ux) assert.deepEqual(await get('.hc-counts span').allInnerTexts(),['+ 1 add','~ 1 edit','− '+remove+' delete'])
    await fits()
  }
  await scope('Staging',18,3,1)
  await act('Removals only')
  assert(await focused('[data-filter]'))
  await scope('Staging',18,3,1)
  assert.deepEqual(await resources.allInnerTexts(),['cache.legacy'])
  assert.match(await get('.hc-tools').innerText(),/Removals · 1 of 3 changes/)
  if (ux) {
    await act('Review removal')
    assert(await focused('[data-alternate]'))
    assert.match(await get('.hc-review').innerText(),/Staging \/ Plan 18/)
    assert.match(await get('.decision-note').innerText(),/not reviewed/)
    await act('Mark removal reviewed')
    assert(await focused('[data-mark]'))
    assert.match(await get('.decision-note').innerText(),/Reviewed · Staging \/ Plan 18 · cache.legacy/)
    await act('Undo review mark')
    await get('[data-mark]').press('Enter')
    await act('Close removal review')
    await get('[data-alternate]').press('Enter')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    await act('Review removal')
    if (width===390&&!gallery) {
      for (const w of [821,820,661,660,431,430,390]) {
        await page.setViewportSize({width:w,height:640})
        await fits()
      }
      await page.evaluate(()=>scrollTo(0,document.body.scrollHeight))
      assert.equal(Math.round((await summary.boundingBox()).y),0)
      await page.setViewportSize({width:390,height:785})
    }
  }
  await act('All changes')
  await act('Workspace')
  await page.keyboard.press('Escape')
  assert.deepEqual(await resources.allInnerTexts(),['subnet.preview','route.private','cache.legacy'])
  if (ux) assert.match(await get('.decision-note').innerText(),/Reviewed · Staging/)
  await act('Sandbox')
  await scope('Sandbox',19,2,0)
  assert.equal(await get('[data-change=Delete],.hc-review').count(),0)
  assert.equal(await get('[data-change=Edit] code').innerText(),'cache.legacy')
  if (ux) assert(await get('[data-alternate]').isDisabled())
  await act('Removals only')
  await scope('Sandbox',19,2,0)
  assert.equal(await resources.count(),0)
  assert.match(await get('.hc-empty').innerText(),/No resources would be deleted/)
  await act('All changes')
  await act('Staging')
  await scope('Staging',20,3,1)
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/not reviewed/)
    await act('Review removal')
    await act('Mark removal reviewed')
  }
  await act('Removals only')
  await act('Simulate workspace change')
  assert(await focused('[data-refresh]'))
  assert.equal(await get('[data-filter],[data-alternate],.hc-review,[data-mark],[data-change]').count(),0)
  assert.match(await summary.innerText(),/Out of date/)
  await act('Generate new plan')
  assert(await focused('[data-filter]'))
  await scope('Staging',21,3,1)
  assert.equal(await resources.count(),3)
  if (ux) assert.match(await get('.decision-note').innerText(),/not reviewed/)
})

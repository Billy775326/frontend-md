import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'gamma',selector:'.ga-deck',controls:'button,.ga-outline,.ga-feedback,.ga-poster,.ga-line,.ga-pages,.ga-controls,.ga-copy h3',
  guide:'Speaker notes',back:'Back to deck',entries:['Market','Launch','Team'],
},async ({page,get,act,hit,focused,fits,ux,width,gallery})=>{
  const select = name=>hit(get('[data-heading="'+name+'"]'))
  const slide = i=>hit(get('[data-slide="'+i+'"]'))
  const order = ()=>get('[data-chapter]').evaluateAll(nodes=>nodes.map(n=>n.dataset.chapter))
  const check = async (title,number)=>{
    assert.equal(await get('.ga-copy h3').innerText(),title)
    assert.equal(await get('.ga-controls span').innerText(),'Slide '+number+' of 9')
    assert((await get('[data-slide][aria-pressed=true]').innerText()).includes(title))
  }
  const start = ['Market','Launch','Team']
  await check('Timeline',5)
  if (ux) {
    await act('Locate Timeline')
    await page.keyboard.press('Escape')
    assert(await focused('[data-alternate]'))
    await get('[data-alternate]').press('Enter')
    assert.match(await get('.decision-note').innerText(),/02 \/ Launch \/ 02/)
  }
  await act('Fail next move')
  await act('Allow next move')
  await act('Fail next move')
  await get('[data-move="-1"]').press('Enter')
  assert(await focused('[data-retry]'))
  assert.match(await get('[role=alert]').innerText(),/All three slides stayed in section 2/)
  assert.deepEqual(await order(),start)
  await check('Timeline',5)
  await fits()
  await act('Retry move')
  assert(await focused('[data-heading=Launch]'))
  assert.deepEqual(await order(),['Launch','Market','Team'])
  assert(await get('[data-move="-1"]').isDisabled())
  await check('Timeline',2)
  if (ux) assert.match(await get('.decision-note').innerText(),/01 \/ Launch \/ 02/)
  await act('Previous slide')
  await check('Overview',1)
  assert(await get('[data-turn="-1"]').isDisabled())
  const names = ['Timeline','Decision','Field notes','Opportunity','First route','Owners','Coverage','Next steps']
  for (const [i,title] of names.entries()) {
    await act('Next slide')
    await check(title,i+2)
    await fits()
  }
  assert(await get('[data-turn="1"]').isDisabled())
  assert(await get('[data-move="1"]').isDisabled())
  if (ux) {
    await act('Undo move')
    assert(await focused('[data-heading=Launch]'))
    await check('Timeline',5)
    await act('Hide location')
  } else {
    await select('Launch')
    await slide(1)
    await act('Move section down')
  }
  assert.deepEqual(await order(),start)
  for (const section of start) {
    await select(section)
    for (const i of [2,0,1]) await slide(i)
  }
  await act('Fail next move')
  await act('Move section up')
  await select('Market')
  assert.equal(await get('[data-retry]').count(),0)
  assert.deepEqual(await order(),start)
  if (ux) await act('Locate Timeline')
  else {
    await select('Launch')
    await slide(1)
  }
  await act('Move section down')
  await check('Timeline',8)
  assert(await get('[data-move="1"]').isDisabled())
  if (width===390&&!gallery) for (const w of [851,850,581,580,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await act('Move section up')
  await check('Timeline',5)
  assert.deepEqual(await order(),start)
  if (ux) assert.match(await get('.decision-note').innerText(),/02 \/ Launch \/ 02/)
})

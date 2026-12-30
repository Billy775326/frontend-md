import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'wired',selector:'.sleeper-report',guide:'Reporting notes',back:'Back to feature',
  entries:['Route','Measure','Source'],
  controls:'button,h2,h3,h4,dialog,table,td,th,.rail-story,.rail-bars,.rail-evidence,.decision-note',
},async ({page,get,hit,act,focused,fits,ux,touch,width})=>{
  const size = ()=>get('.rail-story p').first().evaluate(n=>parseFloat(getComputedStyle(n).fontSize))
  const original = await size()
  await act('Large text')
  assert(await size()>original)
  await act('Default text')
  for (const [index,label] of ['01 Platform','02 Sleeper','03 Timetable'].entries()) {
    await act(label)
    assert(await get('h3').nth(index).evaluate(el=>el===document.activeElement))
  }
  const resume = async index=>{
    const button = get('[data-cite="'+index+'"]')
    assert(await focused('[data-cite="'+index+'"]'))
    assert.equal(await button.getAttribute('aria-expanded'),'false')
    assert(await button.evaluate(el=>{
      const box = el.getBoundingClientRect()
      return box.top>=0 && box.bottom<=innerHeight
    }))
    assert(!await get('.rail-figure').isVisible())
  }
  for (const [i,name] of ['Open exhibit 3','Check the western route'].entries()) {
    await act(name)
    assert(await focused('.rail-figure h4'))
    assert.equal(await get('.rail-evidence').evaluate(node=>node.previousElementSibling.dataset.source),String(i))
    const values = ['18','31','22','26']
    assert.deepEqual(await get('.rail-figure td').allTextContents(),values)
    if (ux) {
      await act('Compare growth')
      assert.deepEqual(await get('#rail-delta strong').allTextContents(),['North +13','West +4'])
      await act('Hide growth')
    }
    await act('Enlarge exhibit')
    assert(await focused('[data-close]'))
    assert.deepEqual(await get('dialog td').allTextContents(),values)
    await hit(get('dialog').getByRole('button',{name:'Large text',exact:true}))
    await page.setViewportSize({width:width===1280?520:width,height:580})
    await fits()
    if (i) await act('Close enlargement')
    else await page.keyboard.press('Escape')
    await get('[data-enlarge]:focus').waitFor()
    assert(await size()>original)
    if (i) await page.keyboard.press('Escape')
    else await act('Return to paragraph')
    await resume(i)
    await page.setViewportSize({width,height:785})
    await act('Default text')
    assert.equal(await size(),original)
  }
  await act('Open exhibit 3')
  await act('Check the western route')
  if (touch) await act('Check the western route')
  else await get('[data-cite="1"]').press('Enter')
  await resume(1)
  await act('Back to sections')
  assert(await focused('[data-part="0"]'))
})

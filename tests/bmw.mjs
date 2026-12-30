import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'bmw',selector:'.touring-trims',guide:'Vehicle guide',back:'Back to comparison',
  entries:['Powertrain','Interior','Wheels'],
  controls:'button,table,td,th,dialog,.touring-rims,.touring-filters,.decision-note,.touring-tools',
},async ({page,get,act,focused,fits,ux,touch})=>{
  const sticky = async ()=>{
    const stats = await get('.touring-scroll').evaluate(scroll=>{
      scroll.scrollTop = scroll.scrollHeight
      const header = scroll.querySelector('thead th')
      return [scroll.scrollTop,header.getBoundingClientRect().top-scroll.getBoundingClientRect().top]
    })
    assert(stats[0]>0 && Math.abs(stats[1])<1)
    assert.deepEqual(await get('thead th').allTextContents(),['Feature','Core','Sport'])
  }
  const wheel = async metric=>{
    const sizes = metric?['457.2 mm','508 mm']:['18 in','20 in']
    assert.deepEqual(await get('tbody tr').filter({hasText:'Wheels'}).locator('td').allTextContents(),sizes)
    await act('Inspect wheels')
    assert.deepEqual(await get('.touring-rims span').allTextContents(),sizes)
    assert(await focused('[data-close]'))
    await fits()
    if (touch) await act('Close wheel view')
    else await page.keyboard.press('Escape')
    await get('[data-rims]:focus').waitFor()
  }
  await sticky()
  await act('Dual motor')
  if (ux) {
    await act('Use millimetres')
    await act('Use inches')
    await get('[data-alternate]').press('Enter')
    assert.match(await get('.decision-note').innerText(),/50.8 mm/)
  }
  await act('Differences only')
  assert.equal(await get('tbody tr').count(),1)
  await wheel(ux)
  await act('Cabin')
  assert.match(await get('[role=status]').innerText(),/No differences/)
  assert(!await get('[data-rims]').isVisible())
  await fits()
  await act('Show all equipment')
  assert.equal(await get('tbody tr').count(),4)
  assert.equal(await get('[data-area=cabin]').getAttribute('aria-pressed'),'true')
  await act('Driving')
  assert.deepEqual(await get('tbody tr').first().locator('td').allTextContents(),['All-wheel','All-wheel'])
  await wheel(ux)
  await act('All')
  if (ux) await act('Use inches')
  await act('Single motor')
  assert.deepEqual(await get('tbody tr').first().locator('td').allTextContents(),['Rear-wheel','Rear-wheel'])
  await wheel(false)
  await sticky()
})

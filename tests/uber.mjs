import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'uber',selector:'.market-pickup',guide:'Location details',back:'Back to pickup',
  entries:['Address','West','East'],
  controls:'.market-map,.market-trip,.market-options,.decision-note,button,dialog,.market-choice',
},async ({page,get,act,focused,fits,ux,touch})=>{
  const choice = async i=>{
    const gate = i?'Gate E':'Gate A'
    for (const name of ['entrance','marker']) {
      assert.equal(await get('[data-'+name+'][aria-pressed=true]').getAttribute('data-'+name),String(i))
    }
    assert.match(await get('.market-choice').innerText(),new RegExp(gate))
  }
  const confirmed = async i=>{
    await get('[data-entrance="'+i+'"]:focus').waitFor()
    assert(await get('[data-review]').isDisabled())
    assert.match(await get('[data-confirmed]').innerText(),i?/Gate E · Taxi lane/:/Gate A · Bus stop/)
  }
  await choice(0)
  const positions = ()=>get('[data-entrance],[data-review]').evaluateAll(nodes=>
    nodes.map(node=>[node.offsetTop,node.offsetHeight]))
  const before = await positions()
  assert.equal(before[0][1],before[1][1])
  await act('Select east marker')
  await choice(1)
  assert.deepEqual(await positions(),before)
  await act('Select west marker')
  await choice(0)
  await act('Review pickup')
  assert(await focused('[data-cancel]'))
  await fits()
  await act('Go back')
  await get('[data-review]:focus').waitFor()
  assert.equal(await get('[data-confirmed]').innerText(),'')
  await act('Review pickup')
  await act('Confirm pickup')
  await confirmed(0)
  if (ux) {
    const input = get('input')
    await input.fill('Market Street')
    assert.match(await get('[data-result]').innerText(),/Two entrances/)
    await input.fill('Missing station')
    assert.match(await get('[data-result]').innerText(),/No entrances/)
    assert.equal(await get('[data-entrance]:visible').count(),0)
    await fits()
    await act('Clear')
    assert(await focused('input'))
    await input.fill('Gate E')
    assert.equal(await get('[data-entrance]:visible').count(),1)
    await input.press('Escape')
    assert.equal(await input.inputValue(),'')
    await input.fill('taxi')
    await choice(0)
    assert(await get('[data-review]').isDisabled())
    await act('Preview pickup note')
    assert(!await get('.market-map').isVisible())
    assert.match(await get('.decision-note').innerText(),/West · Bus stop/)
  }
  if (touch) await act('East entrance')
  else await get('[data-entrance="1"]').press('Enter')
  await choice(1)
  if (ux) {
    assert.equal(await get('input').inputValue(),'')
    assert.match(await get('.decision-note').innerText(),/Taxi lane.*striped canopy/)
    assert.doesNotMatch(await get('.decision-note').innerText(),/shelter/)
    await act('West entrance')
    assert.match(await get('.decision-note').innerText(),/Bus stop.*shelter/)
    await act('Return to map')
    await act('East entrance')
    await get('input').fill('no matches')
    assert(await get('[data-review]').isDisabled())
    await act('Clear')
  }
  await act('Review change')
  assert.match(await get('[data-change]').innerText(),/Replace Gate A with Gate E/)
  await page.keyboard.press('Escape')
  await get('[data-review]:focus').waitFor()
  assert.match(await get('[data-confirmed]').innerText(),/Still confirmed at Gate A/)
  await act('Review change')
  assert.match(await get('[data-summary]').innerText(),/East · Taxi lane/)
  await act('Confirm pickup')
  await confirmed(1)
  await act('West entrance')
  await act('Review change')
  await act('Go back')
  await get('[data-review]:focus').waitFor()
  assert.match(await get('[data-confirmed]').innerText(),/Still confirmed at Gate E/)
})

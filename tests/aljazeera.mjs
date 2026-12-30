import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'aljazeera',selector:'.dispatch-blog',guide:'Background',back:'Back to coverage',
  entries:['Route','Opening','Coverage'],
  controls:'button,.dispatch-entry,.dispatch-feed,.dispatch-meta,.dispatch-lead,h3,.dispatch-tools',
},async ({page,root,get,act,focused,fits,gallery,ux,touch})=>{
  const original = '[data-time="10:30"] h3'
  const latest = '[data-time="10:45"] h3'
  const y = ()=>get(original).evaluate(el=>el.getBoundingClientRect().top)
  const count = ()=>get('[data-time]').count()
  const center = async ()=>get(original).evaluate(el=>el.scrollIntoView({block:'center'}))
  const toggle = async name=>{
    await center()
    const top = await y()
    if (touch) await act(name)
    else await root.getByRole('button',{name,exact:true}).press('Enter')
    assert(await focused('[data-updates]'))
    if (ux) assert(Math.abs(await y()-top)<=1,'Moved 10:30 from '+top+' to '+await y())
    await fits()
  }
  assert(await get('.dispatch-photo').evaluate(async (node,file)=>{
    const image = new Image()
    image.src = getComputedStyle(node).backgroundImage.slice(5,-2)
    await image.decode()
    return image.naturalWidth>900 && (!file||image.src.startsWith('data:image/webp'))
  },!gallery))
  assert.equal(await count(),3)
  await act('What changed?')
  assert.match(await get('.dispatch-correction p').innerText(),/platform two/)
  await fits()
  if (ux) {
    await act('Mark 10:30')
    assert(await focused('[data-alternate]'))
    await act('Simulate interruption')
    assert(await get('[data-updates]').isDisabled())
    assert.match(await get('.dispatch-feed').innerText(),/10:30/)
    assert.equal(await count(),3)
    await act('Retry connection')
    assert.equal(await count(),3)
  }
  await toggle('Show 3 updates')
  assert.deepEqual(await get('[data-time]').evaluateAll(nodes=>nodes.map(n=>n.dataset.time)),
    ['10:45','10:38','10:33','10:30','10:15','10:00'])
  assert.equal(await get('.dispatch-correction p').count(),1)
  if (ux) {
    await act('Read latest')
    assert(await focused(latest))
    await act('Back to 10:30')
    assert(await focused(original))
    assert(await y()>0 && await y()<page.viewportSize().height)
    await act('Simulate interruption')
    assert.match(await get('.dispatch-feed').innerText(),/10:45/)
    await act('Retry connection')
    assert.equal(await count(),6)
  }
  await toggle('Hide new entries')
  assert.equal(await count(),3)
  if (ux) {
    assert.match(await get('[data-time="10:30"] time').innerText(),/Marked/)
    await act('Remove marker')
    await act('Simulate interruption')
    assert.match(await get('.dispatch-feed').innerText(),/10:45/)
    assert(await get('[data-updates]').isEnabled())
    await toggle('Show 3 updates')
    assert.equal(await count(),6)
    await act('Retry connection')
    assert.equal(await get('[data-return]').count(),0)
    await toggle('Hide new entries')
  }
  await act('Close correction')
  assert.equal(await get('.dispatch-correction p').count(),0)
  assert(await focused('[data-correction]'))
})

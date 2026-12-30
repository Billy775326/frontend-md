import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'1win',selector:'.ground-board',guide:'Matchday',back:'Back to fixtures',
  entries:['Competition','Venue','Clock'],
  controls:'button,.ground-pitch,.ground-score,.ground-pair,.ground-log,.ground-head,.ground-grid',
},async ({page,get,act,hit,focused,fits,ux,touch})=>{
  const row = id=>get('[data-fixture="'+id+'"]')
  const ids = ()=>get('[data-fixture]').evaluateAll(nodes=>nodes.map(n=>n.dataset.fixture))
  const score = async text=>assert.equal(await get('.ground-score b').innerText(),text)
  const city = 'city-park'
  const cityRow = '[data-fixture="city-park"]'
  const old = ['orchard-west',city,'vale-union']
  const latest = ['vale-union','orchard-west',city]
  await score('2 – 1')
  await hit(row('vale-union'))
  await score('0 – 0')
  assert.equal(await get('ol').innerText(),'No goals yet')
  await hit(row('orchard-west'))
  await score('1 – 0')
  await hit(row(city))
  await act('Refresh scores')
  await score('2 – 2')
  assert.deepEqual(await ids(),latest)
  assert.equal(await row(city).getAttribute('aria-pressed'),'true')
  assert.equal(await get('li').count(),4)
  assert.equal(await get('li').first().locator('strong').innerText(),'2 – 2')
  await act('Sort by pitch')
  assert.deepEqual(await ids(),old)
  await act('Sort by pitch')
  assert.deepEqual(await ids(),latest)
  await act('Replay scores')
  await score('2 – 1')
  if (ux) {
    await act('Follow pitch 02')
    assert.deepEqual(await ids(),[city])
    assert(await get('[data-sort]').isDisabled())
    const position = await row(city).evaluate(n=>n.getBoundingClientRect().top+scrollY)
    if (touch) await act('Refresh scores')
    else {
      await row(city).press('Control+Enter')
      assert(await focused(cityRow))
    }
    assert.equal(await row(city).evaluate(n=>n.getBoundingClientRect().top+scrollY),position)
    assert.match(await page.locator('.ground-reader').innerText(),/City 2, Park 2/)
    await score('2 – 2')
    assert.match(await get('.decision-note').innerText(),/late City update ignored/)
    assert.equal(await get('.ground-others span').count(),2)
    await fits()
    await act('Simulate feed loss')
    await score('2 – 2')
    assert.match(await get('.ground-clock').innerText(),/Last known/)
    assert(await focused('[data-refresh]'))
    assert(await get('[data-gap]').isDisabled())
    await fits()
    await act('Reconnect')
    await score('2 – 2')
    assert.deepEqual(await ids(),[city])
    assert.equal(await get('li').count(),4)
    await act('All fixtures')
    assert.deepEqual(await ids(),latest)
    await hit(row('vale-union'))
    await act('Follow pitch 03')
    await act('Replay scores')
    await score('0 – 0')
    await act('Simulate feed loss')
    await act('Reconnect')
    await score('0 – 1')
    assert.deepEqual(await ids(),['vale-union'])
    await act('All fixtures')
    await hit(row('orchard-west'))
    await act('Follow pitch 01')
    await score('2 – 0')
    await act('All fixtures')
  }
})

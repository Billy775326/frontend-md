import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'algolia',selector:'.ag-lab',controls:'button,.ag-hit,.ag-score,.ag-row,.ag-line',
  guide:'Query settings',back:'Back to rankings',entries:['Search term','Ranking','Records'],
},async ({page,get,act,focused,fits,gallery,ux,width})=>{
  const search = get('#ag-term')
  const order = async (names,positions)=>{
    assert.deepEqual(await get('.ag-item strong').allInnerTexts(),names)
    assert.deepEqual(await get('.ag-rank b').allInnerTexts(),positions.flatMap((next,i)=>['#'+(i+1),'#'+next]))
  }
  const products = ['Day pack','Soft case','Trail bag']
  await order(products,[1,2,3])
  await act('Boost title')
  await order(products,[2,3,1])
  await act('Show score for Trail bag')
  assert.match(await get('#ag-TB-12').innerText(),/103 points/)
  if (ux) {
    await act('Show movement')
    assert(await focused('[data-alternate]'))
    assert.deepEqual(await get('.ag-delta strong').allInnerTexts(),['Moved down 1','Moved down 1','Moved up 2'])
    await act('Try +10 points')
    await order(products,[1,3,2])
    assert.match(await get('#ag-TB-12').innerText(),/93 points/)
    assert.equal(await get('.decision-note').innerText(),'Trail bag moved ahead of Soft case.')
    await act('Remove 10 points')
    await order(products,[1,2,3])
    await act('Boost title')
    await order(products,[2,3,1])
    if (gallery) {
      await page.click('#before')
      await order(products,[2,3,1])
      await page.click('#after')
      assert(await get('#ag-TB-12').isVisible())
    }
    await act('Hide movement')
    await get('[data-alternate]').press('Enter')
  }
  await act('Hide score for Trail bag')
  await act('Show score for Day pack')
  assert.match(await get('#ag-DP-04').innerText(),/95 base \+ 0 title bonus/)
  await act('Show score for Soft case')
  assert(await get('#ag-DP-04').isHidden())
  await page.keyboard.press('Escape')
  assert(await focused('[data-score="SC-10"]'))
  await act('Use baseline')
  await order(products,[1,2,3])
  if (ux) assert.equal(await get('.decision-note').innerText(),'No rank changes')
  await act('Boost title')
  await search.fill('   ')
  await act('Search')
  assert(await focused('#ag-term'))
  assert.match(await get('[role=alert]').innerText(),/product name/)
  await order(products,[2,3,1])
  await search.press('Escape')
  assert.equal(await search.inputValue(),'trail bag')
  await search.fill('  Soft   Case ')
  await order(products,[2,3,1])
  await search.press('Enter')
  await order(['Soft case'],[1])
  assert.equal(await get('[data-query]').innerText(),'soft case')
  assert.match(await get('.ag-tools').innerText(),/\+0 points/)
  await act('Boost title')
  await act('Show score for Soft case')
  assert.match(await get('#ag-SC-10').innerText(),/109 points/)
  await act('Query settings')
  await page.keyboard.press('Escape')
  await order(['Soft case'],[1])
  assert(await get('#ag-SC-10').isVisible())
  await search.fill('travel')
  await act('Search')
  await order(['Soft case','Trail bag'],[1,2])
  await search.fill('<b>unknown</b>'+'x'.repeat(150))
  await act('Search')
  assert.equal(await get('.ag-hit,[data-boost],[data-query] b').count(),0)
  assert.match(await get('.ag-empty').innerText(),/No matching/)
  await fits()
  await act('Try trail bag')
  await order(products,[1,2,3])
  if (ux&&width===390&&!gallery) {
    for (const w of [821,820,541,540,390]) {
      await page.setViewportSize({width:w,height:785})
      await fits()
    }
    await act('Show score for Trail bag')
    const pin = get('.ag-context')
    assert.equal(await pin.evaluate(el=>getComputedStyle(el).position),'sticky')
    assert((await pin.boundingBox()).y>=0)
    await page.setViewportSize({width,height:240})
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('.ag-context')).position==='static')
    await page.setViewportSize({width,height:785})
  }
})

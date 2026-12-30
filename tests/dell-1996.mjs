import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'dell-1996',selector:'.pc-directory',guide:'Ordering guide',back:'Back to catalogue',
  entries:['Desktop','Notebook','Reference'],controls:'input,button,th,td,.pc-banner,.pc-band,.pc-file,.pc-nav',
},async ({page,root,get,act,focused,fits,ux})=>{
  assert.equal(await get('img').count(),2)
  await get('img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
  await get('img').evaluateAll(images=>Promise.all(images.map(img=>new Promise(resolve=>{
    img.onerror = resolve
    img.src = 'data:image/png;base64,AA=='
  }))))
  assert(await get('img').evaluateAll(images=>images.every(img=>!img.naturalWidth)))
  assert.match(await root.innerText(),/N-220 · Ref. B16/)
  await get('[data-book="0"]').focus()
  await page.keyboard.press('Tab')
  assert(await focused('[data-book="1"]'))
  await page.keyboard.press('Enter')
  assert.match(await get('.pc-file').innerText(),/B16/)
  await page.keyboard.press('Escape')
  assert(await focused('[data-book="1"]'))
  await act('Text index')
  assert.equal(await get('img').count(),0)
  await act('D-440 details')
  assert.match(await get('.pc-file').innerText(),/A04/)
  await act('Return to list')
  assert(await focused('[data-book="0"]'))
  await fits()
  if (ux) {
    assert.match(await get('.decision-note').innerText(),/^Use the complete model number/)
    await act('Look up')
    assert(await focused('input'))
    await get('input').fill('N-22')
    await get('input').press('Enter')
    assert.match(await get('[role=status]').innerText(),/No exact match/)
    assert.equal(await get('input').inputValue(),'N-22')
    await fits()
    await act('Clear')
    assert.equal(await get('input').inputValue(),'')
    await get('input').fill(' b16 ')
    await act('Look up')
    assert.match(await get('.pc-file').innerText(),/N-220/)
    await act('Return to list')
    assert(await focused('input'))
    assert.equal(await get('input').inputValue(),' b16 ')
    await get('input').fill('D-440')
    await get('input').press('Enter')
    assert.match(await get('.pc-file').innerText(),/A04/)
    await act('Find notebook')
    assert.equal(await get('.decision-note').innerText(),'Print reference · 1996 / B16')
    assert.match(await get('.pc-file').innerText(),/N-220/)
    await fits()
    await act('Back to directory')
    assert(await get('table').isVisible())
    assert(await focused('[data-alternate]'))
    assert.equal(await get('input').inputValue(),'D-440')
  }
  await act('Picture catalogue')
  await act('N-220 details')
  await act('Return to list')
  assert(await focused('[data-book="1"]'))
})

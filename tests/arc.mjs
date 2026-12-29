import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'arc',selector:'.ar-letter',controls:'button,.ar-copy,.ar-dates,.ar-entry,.ar-library,.ar-options,pre',
  guide:'Reader resources',back:'Back to letter',entries:['Collection','Export','Archive'],
},async ({page,get,act,focused,fits,ux,width,gallery})=>{
  const open = ux?'Show export steps':'Export collection'
  const close = ux?'Close steps':'Close library'
  const trigger = ux?'[data-alternate]':'[data-export]'
  async function download(folder,n) {
    const [file] = await Promise.all([page.waitForEvent('download'),act('Download JSON')])
    assert.equal(file.suggestedFilename(),'sunday-'+folder+'.json')
    const data = JSON.parse(await readFile(await file.path(),'utf8'))
    assert.equal(data.collection,folder)
    assert.equal(data.links.length,n)
    for (const [i,link] of data.links.entries()) {
      assert(link.title.length>0)
      assert.equal(link.url,'https://library.example/'+folder+'/'+(i+1))
    }
    await file.delete()
    assert.match(await get('.ar-entry').innerText(),/Download requested/)
  }
  await act('Jump to June')
  assert.match(await get('.ar-milestone b').textContent(),/June 30, 2027 · 18:00\sUTC/)
  assert(await get('.ar-milestone').evaluate(el=>{
    const r = el.getBoundingClientRect()
    return r.top>=0&&r.bottom<=innerHeight
  }))
  await act(open)
  await act('Field notes (2)')
  await act('Fail next export')
  await act('Use normal export')
  await act('Fail next export')
  await act('Prepare export')
  assert(await focused('[data-prepare]'))
  assert.match(await get('[role=alert]').innerText(),/Could not prepare/)
  assert.equal(await get('[data-file]').count(),0)
  await fits()
  await act('Reader resources')
  await page.keyboard.press('Escape')
  await act('Back to April')
  assert.equal(await get('[data-folder=notes]').getAttribute('aria-pressed'),'true')
  await act('Retry export')
  assert(await focused('[data-file]'))
  await act(close)
  assert(await focused(trigger))
  await act('Jump to June')
  if (ux) assert.match(await get('pre').innerText(),/Field notes · File ready/)
  await act(open)
  await download('notes',2)
  if (ux) {
    await act('I checked 2 links')
    assert.match(await get('pre').innerText(),/File checked by you/)
    await act('Undo check')
    await act('I checked 2 links')
  }
  await act('Essays (3)')
  assert.equal(await get('[data-file]').count(),0)
  assert.equal(await get('[data-verify]').count(),0)
  await act('Prepare export')
  await download('essays',3)
  if (ux) await act('I checked 3 links')
  if (width===390&&!gallery) for (const w of [761,760,390]) {
    await page.setViewportSize({width:w,height:785})
    await fits()
  }
  await page.keyboard.press('Escape')
  assert(await focused(trigger))
  assert.equal(await get('.ar-library').count(),0)
  await get('[data-date]').press('Enter')
  assert.match(await get('.ar-milestone b').textContent(),/April 8/)
})

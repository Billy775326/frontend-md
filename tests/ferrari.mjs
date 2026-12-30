import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'ferrari',selector:'.monza',guide:'Archive notes',back:'Back to archive',
  entries:['Venue','Documents','Film'],controls:'button,th,td,table,.monza-seasons,.monza-record,#monza-sheet',
},async ({get,root,act,focused,fits,page,ux})=>{
  const record = get('#monza-sheet')
  const compare = get('#monza-compare')
  const hero = get('.monza-hero')
  const still = ()=>hero.evaluate(el=>getComputedStyle(el).backgroundImage.includes('url('))
  assert(await still())
  assert.equal(await root.locator('video,audio').count(),0)
  await act('Read record')
  assert.match(await record.innerText(),/1983.*Row three\nPit log · Not archived/)
  if (ux) {
    await act('Text archive')
    assert(!await still())
    await fits()
  }
  await act('1984 season')
  assert(await focused('[data-year="1"]'))
  assert.match(await record.innerText(),/1984.*Row two\nPit log · Lap 18/)
  await fits()
  if (ux) {
    assert(await compare.isVisible())
    assert.match(await get('tr[aria-current]').innerText(),/1984/)
    await act('1983 season')
    assert.match(await get('tr[aria-current]').innerText(),/1983/)
    assert.equal(await get('tr[aria-current] td').last().innerText(),'Not archived')
    await act('Show film still')
    assert(await still())
    await act('Close comparison')
    await act('1984 season')
    assert(!await compare.isVisible())
    await get('[data-compare]').press('Enter')
    await page.keyboard.press('Escape')
    assert(!await compare.isVisible())
    assert(await focused('[data-compare]'))
    await act('Text archive')
    await fits()
    await act('Show film still')
  }
  await act('Close record')
  await act('1983 season')
  const noImage = await page.addStyleTag({content:'.monza {--still:none!important}'})
  assert(!await still())
  await act('1984 season')
  await act('Read record')
  assert(!await still())
  assert.match(await record.innerText(),/Lap 18/)
  await page.keyboard.press('Escape')
  assert(!await record.isVisible())
  assert(await focused('[data-sheet]'))
  await noImage.evaluate(el=>el.remove())
})

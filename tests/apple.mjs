import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'apple',selector:'.studio-shop',guide:'Specifications',back:'Back to Studio',
  entries:['Display','Enclosure','Storage'],
  controls:'button,.local-bar,.studio-compare,.studio-tier,.studio-pickup,.studio-delta,.showroom,.configuration',
},async ({page,get,act,focused,fits,ux,gallery})=>{
  const has = async text=>assert((await get('.configuration').innerText()).includes(text),text)
  const pressed = async key=>assert.equal(await get('[data-intent="'+key+'"]').getAttribute('aria-pressed'),'true')
  const back = async ()=>{
    await page.keyboard.press('Escape')
    assert(await focused('[data-intent="review"]'))
  }
  await pressed('256')
  await act('512 GB')
  await has('512 GB selected')
  await act('View silver finish')
  assert.equal(await get('.device').getAttribute('aria-label'),'Silver rear enclosure')
  if (ux) {
    await act('Compare storage')
    assert.equal(await get('[data-alternate]').getAttribute('aria-expanded'),'true')
    await has('96 GB short')
    await has('160 GB free')
    await act('Photos · 180 GB')
    await has('44 GB free')
    await has('300 GB free')
    await act('Archive · 560 GB')
    await has('Neither tier fits')
    await has('80 GB short')
    await pressed('512')
    await fits()
    await act('Video · 320 GB')
    await act('256 GB')
    assert.match(await get('.studio-delta[data-selected=true]').innerText(),/96 GB short/)
    await act('512 GB')
    assert.match(await get('.studio-delta[data-selected=true]').innerText(),/160 GB free/)
    await get('.studio-compare').evaluate(el=>el.scrollIntoView({block:'end'}))
    const bar = get('.local-bar')
    assert(await bar.evaluate(el=>{
      const rect = el.getBoundingClientRect()
      return rect.top>=0 && rect.bottom<=innerHeight
    }))
    assert.match(await bar.innerText(),/512 GB · Silver · \$1,499/)
  }
  await act('Review configuration')
  assert(await focused('[data-intent="summary"]'))
  await has('512 GB selected')
  await has('No order placed')
  if (ux) {
    await act('Check pickup availability')
    await has('Availability is unknown')
    await fits()
    await back()
    await pressed('512')
    await act('Review configuration')
    await act('Retry pickup check')
    await has('512 GB unavailable today')
    assert(await focused('[data-intent="availability"]'))
  }
  await act('Return to gallery')
  await pressed('512')
  assert.equal(await get('.device').getAttribute('aria-label'),'Silver rear enclosure')
  await act('View display')
  if (ux) {
    await pressed('sample-1')
    await act('Close storage comparison')
    assert.equal(await get('.studio-compare').count(),0)
  }
  await act('256 GB')
  await act('Review configuration')
  await has('256 GB selected')
  assert.equal(await get('[data-intent="availability"]').count(),0)
  if (ux) {
    await act('Check pickup availability')
    await act('Retry pickup check')
    await has('256 GB available today')
    await has('96 GB short')
  }
  await back()
  await pressed('256')
  assert.match(await get('.device').getAttribute('aria-label'),/Studio display/)
})

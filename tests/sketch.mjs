import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'sketch',selector:'.sk-studio',controls:'button,.sk-pair,.sk-symbol,.sk-line,.sk-actions,.sk-row,.sk-inspector,.sk-panel,.sk-source',
  guide:'Override settings',back:'Back to symbol',entries:['Icon','Label','Spacing'],
},async ({page,get,act,focused,fits,ux,gallery})=>{
  const field = get('input')
  const property = name=>get('[data-property="'+name+'"] .sk-source')
  async function verify(label,pad,star,count,v2=false) {
    const samples = await get('.sk-symbol').evaluateAll(nodes=>nodes.map(el=>{
      const style = getComputedStyle(el)
      return [el.lastElementChild.textContent,el.firstElementChild.ariaLabel,
        parseFloat(style.paddingLeft),parseFloat(style.paddingRight),style.fontSize]
    }))
    const base = v2?16:12
    assert.deepEqual(samples,[
      [v2?'Next step':'Continue','Arrow',base,base,'17px'],
      [label,star?'Star':'Arrow',pad,pad,'17px'],
    ])
    assert((await get('.decision-note').innerText()).endsWith(count+' override'+(count===1?'':'s')))
    if (ux) assert.equal(await get('[data-inherited=false]').count(),count)
    await fits()
  }
  await verify('Save draft',18,true,3)
  await act('Preview library v2')
  assert(await focused('[data-apply]'))
  await verify('Save draft',18,true,3)
  await act('Cancel')
  assert(await focused('[data-library]'))
  await act('Preview library v2')
  await act('Close preview')
  assert(!await get('#sk-diff').isVisible())
  await act('Reset label')
  await verify('Continue',18,true,2)
  await act('Preview library v2')
  if (ux) assert.match(await get('#sk-diff').innerText(),/Label follows the master. Local padding stays./)
  await act('Use library v2')
  await verify('Next step',18,true,2,true)
  if (ux) {
    await act('Reset padding')
    await verify('Next step',16,true,1,true)
    await act('Reset icon')
    await verify('Next step',16,false,0,true)
    await act('Restore star')
    await act('Restore label override')
    await verify('Save draft',16,true,2,true)
    await act('Restore padding')
    await act('Reset padding')
    await act('Reset label')
    await verify('Next step',16,true,1,true)
    await get('[data-alternate]').press('Enter')
    assert(await focused('[data-alternate]'))
  } else {
    await act('Reset icon')
    await verify('Next step',18,false,1,true)
    await act('Restore star')
  }
  await act('Restore label override')
  await act('Edit label')
  assert(await focused('input'))
  assert(await get('[data-label]').isDisabled())
  await field.fill('   ')
  await act('Save label')
  assert.equal(await field.getAttribute('aria-invalid'),'true')
  assert(await focused('input'))
  await verify('Save draft',18,true,3,true)
  const long = '<New> & '+ 'LongLabel'.repeat(12)
  await field.fill(long)
  if (gallery) {
    await act('Override settings')
    await page.keyboard.press('Escape')
    assert.equal(await field.inputValue(),long)
  }
  await field.press('Enter')
  assert(await focused('[data-edit]'))
  await verify(long,18,true,3,true)
  await act('Reset label')
  await act('Restore label override')
  await verify(long,18,true,3,true)
  await act('Edit label')
  await field.fill('Temporary')
  await field.press('Escape')
  assert(await focused('[data-edit]'))
  await act('Edit label')
  assert.equal(await field.inputValue(),long)
  await act('Discard edit')
  await act('Edit label')
  await field.fill('Next step')
  await act('Save label')
  await verify('Next step',18,true,3,true)
  if (ux) assert.equal(await property('Label').innerText(),'Local')
  await act('Preview library v1')
  await page.keyboard.press('Escape')
  assert(await focused('[data-library]'))
  await act('Preview library v1')
  await act('Use library v1')
  await verify('Next step',18,true,3)
  await act('Reset label')
  await verify('Continue',18,true,2)
})

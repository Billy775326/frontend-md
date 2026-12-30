import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'hp',selector:'.hp-drivers',guide:'Installation notes',back:'Back to drivers',
  entries:['System','Model','Package'],
  controls:'button,.hp-options,.hp-lookup,.hp-actions,.hp-product,.hp-result,h2,h3',
},async ({page,get,act,focused,fits,ux,touch})=>{
  const result = get('.hp-result')
  const field = get('#hp-product')
  const has = async text=>assert((await result.innerText()).includes(text),text)
  const cleared = async ()=>{
    assert.equal(await get('[data-save]').count(),0)
    assert.equal(await get('[data-receipt]').innerText(),'')
    assert(!/Driver 1[34]/.test(await result.innerText()))
  }
  const download = async (model,os,id)=>{
    const request = page.waitForEvent('download')
    await act('Save Studio '+model+' list')
    const file = await request
    assert.equal(file.suggestedFilename(),`ST-${model}0-OS${os}-${id}.txt`)
    assert.equal(await readFile(await file.path(),'utf8'),
      `Studio ${model} (ST-${model}0)\nDesktop OS ${os}\nWireless LAN · Driver ${id}\n`)
    await file.delete()
    await has('Requested '+file.suggestedFilename())
  }
  await download(13,5,'13A')
  if (ux) {
    await act('Verify package')
    await has('13 → 13A')
    await has('Requested ST-130-OS5-13A.txt')
  }
  await act('Desktop OS 4')
  assert(await focused('[data-os="4"]'))
  assert.equal(await get('[data-receipt]').innerText(),'')
  await download(13,4,'13L')
  await act('Studio 14')
  await cleared()
  await has('No compatible driver')
  await has('Studio 14 · Desktop OS 4')
  await fits()
  if (ux) {
    await has('14 → No match')
    await act('Check Desktop OS 5')
    assert(await focused('.hp-result [tabindex]'))
    await has('14 → 14B')
  } else await act('Desktop OS 5')
  await download(14,5,'14B')
  if (ux) {
    await field.fill('ST-999')
    await cleared()
    assert.equal(await get('[data-model][aria-pressed=true]').count(),0)
    await act('Find model')
    assert(await focused('#hp-product'))
    assert.equal(await field.inputValue(),'ST-999')
    assert.equal(await field.getAttribute('aria-invalid'),'true')
    await fits()
    await act('Desktop OS 4')
    await cleared()
    assert.equal(await field.inputValue(),'ST-999')
    assert.equal(await field.getAttribute('aria-invalid'),'true')
    await field.fill(' st-130 ')
    if (touch) await act('Find model')
    else await field.press('Enter')
    await has('13 → 13L')
    assert.equal(await field.inputValue(),'ST-130')
    await act('Close package check')
    assert(!(await result.innerText()).includes('13 → 13L'))
    await field.fill('')
    await act('Find model')
    await cleared()
    assert.equal(await field.getAttribute('aria-invalid'),'true')
    await act('Studio 14')
    await cleared()
    assert.equal(await field.inputValue(),'ST-140')
    await act('Desktop OS 5')
    await has('Driver 14B')
    await fits()
  }
  await act('Studio 13')
  await has('Driver 13A')
  assert.equal(await get('[data-receipt]').innerText(),'')
})

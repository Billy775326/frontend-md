import assert from 'node:assert/strict'
import { checkWorkspace } from './workspace.mjs'

await checkWorkspace({
  id:'nvidia',selector:'.gpu-lab',guide:'Test setup',back:'Back to benchmarks',
  entries:['Workload','Metric','Resolution'],
  controls:'button,h2,h3,.gpu-run,.gpu-settings,.gpu-measure,.gpu-strip,.gpu-comparison',
},async ({get,act,focused,fits,ux})=>{
  const verdict = get('.gpu-comparison')
  const has = async text=>assert((await verdict.innerText()).includes(text),text)
  const paused = async reason=>{
    await has('Ranking paused')
    await has(reason)
    assert(!(await verdict.innerText()).includes('fps'))
    assert.equal(await get('.gpu-track').first().isVisible(),!ux)
  }
  const rates = async values=>assert.deepEqual(await get('.gpu-measure').allInnerTexts(),values)
  await rates(['95 fps','86 fps'])
  if (ux) {
    await act('Calculate FPS gap')
    await has('Studio A leads by 9 fps')
  }
  await act('Compare 4K')
  await rates(['95 fps','46 fps'])
  await paused('Different resolutions')
  assert(await focused('[data-resolution]'))
  await fits()
  await act('Try Ultra detail')
  await paused('Different presets')
  await rates(['95 fps','No sample'])
  assert.equal(await get('.gpu-track').count(),1)
  await has('Studio B has no run for 4K Ultra')
  await fits()
  if (ux) {
    await act('Cancel comparison')
    assert(await get('[data-alternate]').isDisabled())
    assert.equal(await get('[data-align]').count(),0)
  }
  await act('Match resolution')
  await paused('Different presets')
  await rates(['95 fps','67 fps'])
  await act('Match detail')
  await has('Matched conditions')
  assert(await get('.gpu-track').first().isVisible())
  if (ux) {
    await act('Calculate FPS gap')
    await act('Compare 4K')
    await act('Use 4K for both')
    assert(await focused('[data-resolution]'))
    await rates(['52 fps','46 fps'])
    await has('Studio A leads by 6 fps')
    await act('Try Ultra detail')
    await paused('Studio B has no run')
    await act('Match detail')
    await has('Studio A leads by 6 fps')
    await act('Compare 1080p')
    await paused('Different resolutions')
    await act('Use 1080p for both')
    await has('Studio A leads by 9 fps')
    await act('Hide gap')
    await has('Matched conditions')
    await act('Compare 4K')
    assert(await get('[data-alternate]').isDisabled())
    await act('Match resolution')
    await get('[data-alternate]').press('Enter')
    await has('Studio A leads by 9 fps')
  }
  await rates(['95 fps','86 fps'])
})

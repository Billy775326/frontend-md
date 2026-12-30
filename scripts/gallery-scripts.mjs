import { readFileSync } from 'node:fs'
import { inlinePolarReplay } from './spacex-assets.mjs'
import { inlineLakeProofs } from './midjourney-assets.mjs'

function inlineEveningMix(source) {
  return source.replace(/spotify-(orbit|iris|echo)\.mp3/g, file => {
    const asset = new URL('../examples/gallery/' + file, import.meta.url)
    return 'data:audio/mpeg;base64,' + readFileSync(asset).toString('base64')
  })
}

const scriptAssets = new Map([
  ['midjourney.js', inlineLakeProofs],
  ['spacex.js', inlinePolarReplay],
  ['spotify.js', inlineEveningMix],
])

export function inlineGalleryScript(path, source) {
  const inline = scriptAssets.get(path)
  return inline ? inline(source) : source
}

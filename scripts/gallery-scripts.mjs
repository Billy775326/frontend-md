import { readFileSync } from 'node:fs'
import { inlinePolarReplay } from './spacex-assets.mjs'
import { inlineLakeProofs } from './midjourney-assets.mjs'

function inlineAudio(source) {
  return source.replace(/(?:spotify-(?:orbit|iris|echo)|suno-(?:full|short))\.mp3/g, file => {
    const asset = new URL('../examples/gallery/' + file, import.meta.url)
    return 'data:audio/mpeg;base64,' + readFileSync(asset).toString('base64')
  })
}

function inlineNorthSession(source) {
  const asset = new URL('../examples/gallery/bmw-m-lap.webm', import.meta.url)
  return source.replace('bmw-m-lap.webm', () => 'data:video/webm;base64,' + readFileSync(asset).toString('base64'))
}

const scriptAssets = new Map([
  ['lamborghini.js', source => source.replace('lamborghini-studio.webp', () =>
    'data:image/webp;base64,' + readFileSync(new URL('../examples/gallery/lamborghini-studio.webp', import.meta.url), 'base64'))],
  ['bugatti.js', source => source.replace('bugatti-profile.webp', () =>
    'data:image/webp;base64,' + readFileSync(new URL('../examples/gallery/bugatti-profile.webp', import.meta.url), 'base64'))],
  ['bmw-m.js', inlineNorthSession],
  ['midjourney.js', inlineLakeProofs],
  ['spacex.js', inlinePolarReplay],
  ['spotify.js', inlineAudio],
  ['suno.js', inlineAudio],
])

export function inlineGalleryScript(path, source) {
  const inline = scriptAssets.get(path)
  return inline ? inline(source) : source
}

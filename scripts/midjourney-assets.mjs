import { readFileSync } from 'node:fs'

export function inlineLakeProofs(source) {
  return source.replace(/midjourney-(reference|morning|dusk)\.webp/g, file => {
    const asset = new URL('../examples/gallery/' + file, import.meta.url)
    return 'data:image/webp;base64,' + readFileSync(asset).toString('base64')
  })
}

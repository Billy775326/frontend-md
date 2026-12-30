import { readFileSync } from 'node:fs'

export function inlinePolarReplay(source) {
  const asset = new URL('../examples/gallery/spacex-orbit.webm', import.meta.url)
  return source.replace('spacex-orbit.webm', () => 'data:video/webm;base64,' + readFileSync(asset).toString('base64'))
}

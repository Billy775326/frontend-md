import { readFileSync } from 'node:fs'

const dir = new URL('../examples/gallery/', import.meta.url)

// Only embed gallery-local WebP references, leaving external URLs and data URLs untouched.
export function inlineGalleryPhotos(css) {
  return css.replace(/url\("([a-z0-9.-]+\.webp)"\)/gi, (_, file) => {
    const data = readFileSync(new URL(file, dir), 'base64')
    return 'url("data:image/webp;base64,' + data + '")'
  })
}

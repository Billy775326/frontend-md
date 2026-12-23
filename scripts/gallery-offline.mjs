import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const dir = new URL('../examples/gallery/', import.meta.url)
const read = (path) => readFileSync(new URL(path, dir), 'utf8')
const html = read('index.html')
  .replace('<link rel="stylesheet" href="gallery.css">', () => '<style>\n' + read('gallery.css') + '</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, path) => '<script>\n' + read(path) + '</script>')
mkdirSync('dist', { recursive: true })
writeFileSync('dist/frontend-md.html', html + '\n<!--\n' + read('../../LICENSE') + '-->\n')
console.log('Open dist/frontend-md.html in your browser')

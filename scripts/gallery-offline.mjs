import { inlineLakeProofs } from './midjourney-assets.mjs'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const dir = new URL('../examples/gallery/', import.meta.url)
const read = (path) => readFileSync(new URL(path, dir), 'utf8')
const portrait = readFileSync(new URL('mika.webp', dir)).toString('base64')
const sky = readFileSync(new URL('deepseek-sky.webp', dir)).toString('base64')
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, path) => '<style>\n' + read(path) + '</style>')
  .replace('url("deepseek-sky.webp")', 'url("data:image/webp;base64,' + sky + '")')
  .replace('url("mika.webp")', 'url("data:image/webp;base64,' + portrait + '")')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, path) => '<script>\n' + (path === 'midjourney.js' ? inlineLakeProofs(read(path)) : read(path)) + '</script>')
mkdirSync('dist', { recursive: true })
writeFileSync('dist/frontend-md.html', html + '\n<!--\n' + read('../../LICENSE') + '-->\n')
console.log('Open dist/frontend-md.html in your browser')

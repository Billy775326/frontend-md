import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

const url = 'https://github.com/Billy775326/frontend-md'
const wiki = url + '/wiki/Enterprise'
const read = file => readFileSync('enterprise/' + file,'utf8')
const index = read('README.md')
const pages = new Map()
const directory = new Map()
const ids = readdirSync('enterprise',{withFileTypes:true}).filter(entry => entry.isDirectory()).map(entry => entry.name)
const links = [...index.matchAll(/^\| ([^|]+) \| \[([^\]]+)\]\(([^)]+)\)/gm)]
assert.deepEqual(links.map(m=>m[3].slice(wiki.length+1)).sort(),ids.sort())
const prompts = new Set()
const first = (doc, prefix) => {
  const line = doc.split('\n').find(line => line.startsWith(prefix))
  assert(line,prefix)
  return line.slice(prefix.length)
}
for (const [,audience,title,href] of links) {
  const key = href.slice(wiki.length+1)
  assert.equal(href,wiki + '-' + key)
  const [design,ux,flow] = ['DESIGN','UX','WORKFLOW'].map(name=>read(key+'/'+name+'.md'))
  for (const doc of [design,ux,flow]) assert(doc.startsWith('# '+title+'\n'))
  assert(design.includes('**Audience · 使用者**　'+audience))
  assert(read('index.html').includes('src="'+key+'/example.js"'))
  assert(read(key+'/example.js').includes("apps.set('" + key + "'"))
  const prompt = first(ux,'**给参与者的任务**　')
  assert(!prompts.has(prompt))
  prompts.add(prompt)
  const step = first(ux,'**Same step · 截图节点**　')
  const result = first(flow,'**Acceptance · 验收**　')
  const path = flow.split('**Try offline')[1].split('\n\n')[1]
  assert(path.includes('→') && ux.includes(result))
  const evidence = flow.split('## Evidence · 业务依据\n\n')[1].split('\n\n## ')[0]
  assert(evidence.includes('](https://'))
  const delta = ux.trim().split('\n\n').at(-1)
  assert(design.includes(delta) && design.includes(step))
  const files = ['design','design-ux'].map(name => {
    const file = key + '/' + name + '.png'
    const png = readFileSync('enterprise/'+file)
    assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
    assert.equal(png.subarray(-12).toString('hex'),'0000000049454e44ae426082')
    assert(ux.includes(']('+name+'.png)') && design.includes(']('+name+'.png)'))
    return 'https://raw.githubusercontent.com/Billy775326/frontend-md/main/enterprise/'+file
  })
  assert(!readFileSync('enterprise/'+key+'/design.png').equals(readFileSync('enterprise/'+key+'/design-ux.png')))
  const versions = ['DESIGN.md','DESIGN.md + UX.md']
  const pictures = width => files.map((src,i) =>
    `<picture><img src="${src}" width="${width}%" align="top" alt="${key.toUpperCase()} · ${versions[i]}"></picture>`)
  const base = url + '/blob/main/enterprise/'+key+'/'
  const docs = ['DESIGN.md','UX.md','WORKFLOW.md','example.js'].map(name=>`[${name}](${base}${name})`).join(' · ')
  if (!directory.has(audience)) directory.set(audience,[])
  directory.get(audience).push(`- [${title}](${href}) — ${prompt}`)
  pages.set('Enterprise-'+key,[
    `[Enterprise · 企业应用](${wiki}) / ${audience}`,
    '# '+title,
    '> '+prompt,
    '<a name="pair"></a>',
    '**Same step · 截图节点**　'+step,
    '<details>\n<summary><strong>DESIGN.md　/　DESIGN.md + UX.md</strong> · Expand or collapse · 点图展开或收起<br>\n'+pictures(49).join(' ')+'</summary>',
    ...pictures(100).map((img,i)=>`**${versions[i]}** · [Open PNG · 打开原图](${files[i]})\n\n${img}`),
    '[↑ Back to thumbnails · 回到缩略图](#user-content-pair)\n\n</details>',
    delta, docs,
    '## Try the workflow · 试走路径',
    `[Download ZIP · 下载并解压](${url}/archive/refs/heads/main.zip)　Open <code>enterprise/index.html</code> → **${key.toUpperCase()}**`,
    path, result,
    '## Decision · 设计取舍',
    ux.split('## Interaction and trade-off · 交互与取舍\n\n')[1].split('\n\n## ')[0],
    '## Sources and scope · 来源与边界', evidence,
    flow.split('## Deployment considerations · 真实接入边界\n\n')[1].split('\n\n')[0],
    'Local simulation with fictional data. 本地演示使用虚构数据，尚未经过真实用户验证。',
    `[← All workflows · 返回企业应用](${wiki})`,
  ].join('\n\n'))
}
const roleId = name => name.split(' ')[0].toLowerCase()
const linkToRole = name => `[${name}](#user-content-${roleId(name)})`
pages.set('Enterprise',[
  `[Home](${url}/wiki) · [中文首页](${url}/wiki/Home-zh-CN) · [134 visual references · 视觉图库](${url}/wiki/Gallery)`,
  '# Enterprise workflows · 企业应用',
  'Start with the person making the decision. Ten business systems and a separate access administration example each cover one workflow. 按角色选择业务流程，点击案例可就地展开两版截图。',
  [...directory.keys()].map(name => linkToRole(name)).join(' · '),
  ...Array.from(directory, ([name,rows]) =>
    `<a name="${roleId(name)}"></a>\n\n## ${name}\n\n${rows.join('\n')}`),
  '## Offline demo · 动手试',
  `[Download ZIP · 下载项目](${url}/archive/refs/heads/main.zip)　Open <code>enterprise/index.html</code>. Switch modes at the same step. 解压后离线打开，切换版本保留当前步骤。Reset 重置当前流程，刷新清除全部演示数据。`,
  'These are browser simulations. 仿真场景没有连接真实设备、用户账号或业务系统。权限检查与审计仅供演示。',
  `[Specifications and references · 设计文档与参考来源](${url}/tree/main/enterprise)`,
].join('\n\n'))
if (process.argv.includes('--write')) {
  mkdirSync('wiki-preview',{recursive:true})
  for (const [name,body] of pages) writeFileSync('wiki-preview/'+name+'.md',body+'\n')
}
console.log(ids.length + ' enterprise examples and '+pages.size+' Wiki documents checked')

import { comparison, enterprise, wiki } from './wiki-style.mjs'

const repo = wiki.slice(0, -5)
const raw = 'https://raw.githubusercontent.com/Billy775326/frontend-md/main/docs/'
const masthead = `<picture><img src="${raw}wiki/masthead.svg" width="100%" alt="frontend-md · DESIGN.md + UX.md"></picture>`

export function home(zh, total, categoryCount) {
  const t = (en, cn) => (zh ? cn : en)
  const start = wiki + '/Getting-Started' + t('', '-zh-CN')
  const nav = [
    [t('中文', 'English'), wiki + t('/Home-zh-CN', '')],
    [t('Start', '入门'), start],
    [t('Gallery', '分类'), wiki + '/Gallery#user-content-categories'],
    [t('Index', '索引'), wiki + '/Gallery-Index'],
    [t('UX', '问题'), wiki + '/UX-Questions'],
  ]
    .map(([text, href]) => `<a href="${href}"><strong>${text}</strong></a>`)
    .join(' · ')
  const feature = comparison(
    t('Accommodation comparison', '住宿候选比较'),
    'example-airbnb',
    ['design', 'design-ux'].map((mode) => raw + 'gallery/airbnb-' + mode + '.png'),
    t('en', 'zh')
  )
  const examples = [
    [
      t('Compare results', '比较数据'),
      t('Which batch is still running?', '哪批任务还在运行？'),
      'ibm',
      'IBM',
    ],
    [
      t('Keep a draft', '保留输入'),
      t('Where does a reply go when you change threads?', '切换讨论串后，未发出的回复去哪了？'),
      'slack',
      'Slack',
    ],
    [
      t('Recover from errors', '失败恢复'),
      t('Which cell needs a retry after saving fails?', '状态保存失败后，哪一格需要重试？'),
      'monday',
      'monday.com',
    ],
    [
      t('Review evidence', '核对证据'),
      t('Does the citation support the claim?', '这条引证能支撑原文的结论吗？'),
      'anthropic',
      'Anthropic',
    ],
  ]
  return [
    masthead,
    `<p align="center">${nav}</p>`,
    t(
      `**frontend-md** is a frontend design and interaction knowledge base for AI-assisted development. Its ${total} examples across ${categoryCount} categories compare the same task using a visual specification alone and with interaction guidance.`,
      `**frontend-md** 是面向 AI 辅助开发的前端设计与交互知识库，收录 ${categoryCount} 个分类、${total} 个案例。每组对照都从同一步操作出发，展示在 ` +
        '`DESIGN.md` 的基础上加入 `UX.md` 后，用户能看到什么、如何操作、怎样恢复。'
    ),
    `**[${t(enterprise.en, enterprise.zh)}](${enterprise.url}${t('', '-zh-CN')})**${t(' ', '　')}${t('Browse by role, workflow and design language.', '按岗位、业务流程和设计语言选择方案。')}`,
    t('## Featured comparison', '## 精选对照'),
    '<a name="example-airbnb"></a>',
    t(
      `**[Airbnb · Shortlisting accommodation](${wiki}/Example-airbnb)** Two people, two nights. After switching to the map, can you still tell which listing you selected and what the stay will cost?`,
      `**[Airbnb · 住宿候选比较](${wiki}/Example-airbnb)**　两个人住两晚。切到地图后，你还能认出刚才的房源、算清整次住宿的费用吗？`
    ),
    feature,
    t(
      'Both views select pin 12. The second keeps the stay dates and price basis visible. The listings and prices are fictional.',
      '两版都选中地图上的 12 号标记。右图保留入住日期和计价方式，便于区分每晚均价与两晚总价。房源和价格均为模拟数据。'
    ),
    '<a name="example-ibm"></a>',
    t('## Design decisions', '## 按设计问题查找'),
    [
      t('| Design question | Example |', '| 设计问题 | 案例 |'),
      '| --- | --- |',
      ...examples.map(
        ([decision, question, id, name]) =>
          `| **${decision}**${t('<br>', '　')}${question} | [${name}](${wiki}/Example-${id}) |`
      ),
    ].join('\n'),
    t('## Using the examples', '## 使用方法'),
    t(
      `1. **Choose a task.** Open the [workflow index](${wiki}/Gallery-Index) and follow a reference to the case.\n2. **Compare both designs.** Expand a screenshot in place or [download the examples](${repo}/archive/refs/heads/main.zip) and follow the [offline guide](${start}).\n3. **Adapt the decision.** Use the [project worksheet](${start}#user-content-project) to record your constraints and acceptance criteria.`,
      `1. **选任务**　在[案例索引](${wiki}/Gallery-Index)中查找参考项目，打开对应案例。\n2. **对照操作**　点缩略图原位展开，再点收起。也可以[下载示例](${repo}/archive/refs/heads/main.zip)，按[入门指南](${start})离线操作。\n3. **接入项目**　用[项目工作表](${start}#user-content-project)记录设计约束、交互取舍和验收条件。`
    ),
    t('## See also', '## 参见'),
    t(
      `[Workspace navigation](${wiki}/Workspace-navigation) · [Table and detail layouts](${wiki}/UI) · [Failed saves and recovery](${wiki}/UX) · [Six design decisions](${repo}/blob/main/FRONTEND.md)`,
      `[工作区导航](${wiki}/Workspace-navigation) · [表格与详情布局](${wiki}/UI-zh-CN) · [保存失败与恢复](${wiki}/UX-zh-CN) · [六个设计问题](${repo}/blob/main/docs/FRONTEND.zh-CN.md)`
    ),
    t('## References', '## 参考资料'),
    t(
      `[Interaction guidelines](${repo}/blob/main/UX.md) · [Sources and credits](${repo}/blob/main/THIRD_PARTY_NOTICES.md)`,
      `[交互规范](${repo}/blob/main/docs/UX.zh-CN.md) · [来源与致谢](${repo}/blob/main/THIRD_PARTY_NOTICES.md)`
    ),
  ].join('\n\n')
}

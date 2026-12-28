# Prisma · Model relations

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md) · [Styles](../../../examples/gallery/prisma.css) · [Interaction rules](UX.md)

Use Sora at medium weight for headings, Inter for fields and a monospace face for the query path. Fall back to Arial and system monospace offline. Soft white cards and hairline field rules sit on a paper-grain background. Reserve the three prism colors for small accents.

标题使用中等字重的 Sora，字段采用 Inter，查询路径用等宽字体。离线可回退到 Arial 与系统等宽字体。在纸纹背景上使用白色圆角卡和细分隔线，棱镜三色只用于小面积强调。

| Surface | Visual treatment |
| --- | --- |
| Record pair | Align two white cards around the manager arrow. A cyan header identifies the current user. Mist gray marks a normal target, amber a cycle and coral a missing record. Each has an explicit state label. |
| Navigation | The black 48px primary pill has a thin prism rim, lightens on hover and loses its shadow on press. Outline controls darken on hover and fill gray on press. Keyboard focus has a deep cyan outline. |
| Query and trace | Field boundaries offer line breaks. Depth and ID stay together. Expanded controls and the current step have cyan borders and a pale fill. The inverse list stays inside the current card. |
| Feedback and width | Show matching names in amber alongside both IDs. Put the missing key and recovery button in the target card. At 820px and below, stack records with a downward arrow. Wrap path buttons whole. The standalone field glossary is a white rounded dialog. |

| 区域 | 视觉表现 |
| --- | --- |
| 两条记录 | 两张白卡沿经理箭头对齐。青色标题表示当前用户，雾灰、琥珀和珊瑚色分别表示正常目标、循环和记录缺失，均配有文字。 |
| 导航 | 48px 高的黑色胶囊按钮带细三色边，悬停变亮，按下时移除阴影。描边按钮悬停时边线加深，按下填灰。深青色外框标出键盘焦点。 |
| 查询与路径 | 查询按字段边界换行，层级和编号放在一起。展开控件与当前层使用青色描边和浅底。下属列表留在当前卡内。 |
| 反馈与宽度 | 琥珀色提示列出同名者的两个编号。缺失键与恢复按钮放在目标卡内。宽度不超过 820px 时上下排列记录，箭头向下，路径按钮整体换行。独立文件中字段说明使用白色圆角弹窗。 |

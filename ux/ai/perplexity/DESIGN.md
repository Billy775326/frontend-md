# Perplexity · Checking a citation

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md) · [Styles](../../../examples/gallery/perplexity.css) · [Interaction and acceptance](UX.md)

Use a near-white canvas and #0b2833 ink. Keep the 194 px study navigation quiet, with a pale background and a thin right edge. The reading column is 722 px wide at most. Set the question in pplxSerif or Georgia and body copy in Inter or Arial. The [leaf sequence](../../../examples/gallery/perplexity.js) is an original illustration for this local example. Both pages use it in the same passage.

近白纸面配深青色文字，侧栏宽 194 像素，浅色背景加细分隔线。阅读正文最大宽度 722 像素。问题使用衬线体，正文使用无衬线体。两版在同一段落使用本项目绘制的叶色插图。

## Visible states · 视觉状态

| Element | Treatment |
| --- | --- |
| Navigation | The same 44 px square at the left of the wordmark contains a split-panel icon. The arrow points toward the rail when expanded and toward the page when collapsed. The collapsed icon sits on pale teal. Section links have a quiet tinted hover surface. |
| Reading list | Use an outlined action at the right of the masthead. The standalone view shows a light reading dialog and a dark close action over a dim backdrop. The gallery uses its shared brief. |
| Citation | A closed pill shows its reference number and short title. The open pill uses a hooked arrow, a return label and teal border. In the enhanced answer, underline the exact supporting sentence on a pale teal highlight. Several passages may be marked at once. |
| Evidence | A white area with a fine border and 14 px corners contains the source number, bold title and smaller page reference. Use a serif passage and a thin teal rule. For missing evidence show the availability message and saved-copy action in place of the excerpt. Label a recovered reference **Saved copy**. |
| Notebook | A pale button adds an excerpt. An outlined teal state reads **Remove from notebook**. A count and a text prompt distinguish an empty notebook from one with saved passages. Each entry shows a title, claim, reference and return action. The graphite download action appears below the entries. |
| Input | Provide 44 px action heights, pale hover and darker pressed fills. Keep a visible teal focus outline with a 3 px gap on links, buttons and section headings. |

桌面导航的收起和展开共用同一个 44 像素方形入口，用箭头方向与底色区分。引用收合时显示编号与标题，展开后显示返回箭头和文字。体验版只标记对应原句，允许多处同时高亮。证据块并列呈现标题、页码和摘录。缺失时显示原因和读取副本的操作。已恢复的资料明确标识副本来源。笔记空态提供说明，有记录后显示条数、返回入口和下载操作。焦点使用独立描边。

## Narrow reading · 窄屏阅读

At 768 px and below, present section links in a horizontal strip and omit the desktop toggle. Keep the citation and the excerpt in the reading column. Below 380 px reduce side padding to 16 px, use a 32 px question and allow long excerpts to wrap.

宽度不超过 768 像素时，章节导航改为顶部横排，隐藏桌面收起按钮。引用和摘录仍在正文中。低于 380 像素时使用 16 像素边距和 32 像素问题标题，长摘录自然换行。

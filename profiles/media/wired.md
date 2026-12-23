# WIRED · Read a long feature

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wired/DESIGN.md)

**长篇专题阅读** — 黑白杂志标题配章节锚点，放大插图后回到引用段落。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L981) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L199)

[UX.md · 体验设计与取舍](../../ux/media/wired/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L248)

A reader checking a magazine claim needs to return to the paragraph after consulting raw values.

**给参与者的任务**　作者说北部线路增长最快。用原始数值验证，再接着读引用该图的段落。

**试走路径**　打开图三，核对北区增长，再回到引文段落。

Both images follow **Open exhibit 3**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L149)　`Open exhibit 3` → `Compare growth` → `Hide growth` → `Return to paragraph`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![WIRED · DESIGN.md](../../docs/gallery/wired-design.png)](../../docs/gallery/wired-design.png) | [![WIRED · DESIGN.md + UX.md](../../docs/gallery/wired-design-ux.png)](../../docs/gallery/wired-design-ux.png) |

**UX.md**　`Compare growth` → `North +13`　·　Undo / 返回　`Hide growth`

Bring the weekly increase into the paragraph. Keep the exhibit reachable for readers who want to verify the subtraction for each corridor. 在原段落核对每周班次增量，展开图表后可对照两条线路的原始年份数据。

**Try · 试一试**　`Open exhibit 3` → `Exhibit 3 · Source values`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-wired)

<!-- gallery:end -->

## Visual evidence

A stark black masthead and narrow display type create a magazine hierarchy on white.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wired/DESIGN.md?plain=1#L330) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wired/DESIGN.md?plain=1#L391)

## Proposed interaction

Use a readable body column with section anchors. Place extended captions beside figures with a route back into the argument.

## Trade-off

Repeated full-width promotion panels interrupt continuity.

## Acceptance case

Open a figure from the middle of an article, dismiss it and resume at the referenced paragraph.

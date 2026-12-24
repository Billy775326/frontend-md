# Framer · Preview layout at different widths

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md)

**页面断点预览** — 黑色画板外放宽度控制，可直接输入非预设宽度并核对标尺。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/creative/framer/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-framer) · [Run locally · 离线试用](../../examples/gallery/README.md)

A designer investigating an intermediate layout needs a reference width and the difference in pixels.

**Same action · 同一步操作**　`Set 624 px` → `624 px · Custom`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Framer · DESIGN.md](../../docs/gallery/framer-design.png)](../../docs/gallery/framer-design.png) | [![Framer · DESIGN.md + UX.md](../../docs/gallery/framer-design-ux.png)](../../docs/gallery/framer-design-ux.png) |

Measure the actual specimen against its requested width. Keep the ruler outside the artboard so it does not change the measurement. 把标尺放在画板外，对照 800 像素设计宽度，切到非预设值时更新差额。

### Try it · 试一试

**给参与者的任务**　想看画板处于两个预设之间的效果。试试 712 像素，说明比桌面基准窄了多少。

**试走路径**　打开桌面对照，选 624 像素，再恢复 800，核对比例。

`Compare to desktop` → `Set 624 px` → `Use 800 px`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare to desktop` → `100% of desktop`　·　Undo / 返回　`Hide ruler`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 12. Responsive layouts](../../UX.md#12-responsive-layouts)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L645) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L63) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L56) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L44)

</details>

<!-- gallery:end -->

## Visual evidence

White type and an almost black artboard frame give the specimen visual priority.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md?plain=1#L340) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md?plain=1#L400)

## Proposed interaction

Put width handles outside the artboard and pair them with an editable pixel value. Keep the active section centered.

## Trade-off

Device presets alone miss failures between standard widths.

## Acceptance case

Enter a width between two presets and verify the ruler and actual content width agree.

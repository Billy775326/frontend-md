# Framer · Preview layout at different widths

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md)

**页面断点预览** — 黑色画板外放宽度控制，可直接输入非预设宽度并核对标尺。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L645) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L63)

[Task UX.md · 专属规范](../../ux/creative/framer/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L56)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Framer · DESIGN.md](../../docs/gallery/framer-design.png)](../../docs/gallery/framer-design.png) | [![Framer · DESIGN.md + UX.md](../../docs/gallery/framer-design-ux.png)](../../docs/gallery/framer-design-ux.png) |

**UX.md**　`Compare to desktop` → `100% of desktop`　·　Undo / 返回　`Hide ruler`

Measure the actual specimen against its requested width. Keep the ruler outside the artboard so it does not change the measurement. 把标尺放在画板外，对照 800 像素设计宽度，切到非预设值时更新差额。

**Try · 试一试**　`Set 624 px` → `624 px · Custom`

[UX.md · 12. Responsive layouts](../../UX.md#12-responsive-layouts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-framer)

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

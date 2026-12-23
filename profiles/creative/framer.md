# Framer · Preview layout at different widths

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md)

**页面断点预览** — 黑色画板外放宽度控制，可直接输入非预设宽度并核对标尺。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L645) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L63)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Framer · DESIGN.md](../../docs/gallery/framer-design.png)](../../docs/gallery/framer-design.png) | [![Framer · DESIGN.md + UX.md](../../docs/gallery/framer-design-ux.png)](../../docs/gallery/framer-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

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

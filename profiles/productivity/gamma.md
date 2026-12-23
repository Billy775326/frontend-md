# Gamma · Reorder presentation sections

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md)

**演示内容编排** — 渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L509) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L39)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Gamma · DESIGN.md](../../docs/gallery/gamma-design.png)](../../docs/gallery/gamma-design.png) | [![Gamma · DESIGN.md + UX.md](../../docs/gallery/gamma-design-ux.png)](../../docs/gallery/gamma-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Move section up` → `02 · Market`

[UX.md · 14. Accessibility](../../UX.md#14-accessibility) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-gamma)

<!-- gallery:end -->

## Visual evidence

A progression of sky gradients and rounded headings reinforces a sequence of sections.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L568) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L631)

## Proposed interaction

Provide an outline next to the slide preview. Move a section together with its child slides using keyboard controls.

## Trade-off

Thumbnail-only dragging makes section boundaries hard to preserve.

## Acceptance case

Move a three-slide section and verify its internal order and selected slide remain intact.

# Saint Laurent · Inspect garment details

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ysl/DESIGN.md)

**服装细节查看** — 方正留白让服装图优先，放大控件避开细节，关闭后保留尺码配色。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L813) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L49)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Saint Laurent · DESIGN.md](../../docs/gallery/ysl-design.png)](../../docs/gallery/ysl-design.png) | [![Saint Laurent · DESIGN.md + UX.md](../../docs/gallery/ysl-design-ux.png)](../../docs/gallery/ysl-design-ux.png) |

Keep the current configuration visible while comparing specifications. Return without reselecting options. 比较规格时保留当前配置，返回时无需重新选择。

**Try · 试一试**　`Inspect weave` → `Linen detail`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-ysl)

<!-- gallery:end -->

## Visual evidence

Small uppercase labels and square framing leave the photographs almost uninterrupted.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ysl/DESIGN.md?plain=1#L232) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ysl/DESIGN.md?plain=1#L291)

## Proposed interaction

Put zoom and material information outside the garment image. Retain the chosen size while examining alternate views.

## Trade-off

Persistent overlays obscure stitching and texture.

## Acceptance case

Zoom a detail, switch image and close. Return to the chosen size and color.

# Saint Laurent · Inspect garment details

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ysl/DESIGN.md)

**服装细节查看** — 方正留白让服装图优先，放大控件避开细节，关闭后保留尺码配色。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/commerce/ysl/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-ysl) · [Run locally · 离线试用](../../examples/gallery/README.md)

A shopper wants to inspect the fabric of a saved jacket without losing size or finish.

**Same action · 同一步操作**　`Inspect weave` → `Linen detail`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Saint Laurent · DESIGN.md](../../docs/gallery/ysl-design.png)](../../docs/gallery/ysl-design.png) | [![Saint Laurent · DESIGN.md + UX.md](../../docs/gallery/ysl-design-ux.png)](../../docs/gallery/ysl-design-ux.png) |

Keep a minimal fitting note below the image. Carry color and size into the fabric inspection without covering the weave. 把试穿记录放在照片外，切换织物细节时保留色号和尺码。

### Try it · 试一试

**给参与者的任务**　近看夹克的织纹，再返回整套造型。请指出刚才查看的颜色与尺码。

**试走路径**　记住当前造型，进入面料细节，回到外套，核对颜色与尺码后取消记录。

`Remember this look` → `Inspect weave` → `Back to jacket` → `Forget look`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Remember this look` → `Look 08 saved`　·　Undo / 返回　`Forget look`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L813) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L49) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L109) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/commerce.js#L35)

</details>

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

# Square · Issue an itemized receipt

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md)

**明细收据生成** — 衬线店名与明细分层，预览后选择打印或电子送达，数量修改同步更新。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L757) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L131)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Square · DESIGN.md](../../docs/gallery/squareup-design.png)](../../docs/gallery/squareup-design.png) | [![Square · DESIGN.md + UX.md](../../docs/gallery/squareup-design-ux.png)](../../docs/gallery/squareup-design-ux.png) |

Check conditions before acting. Show the result beside the same requirements. 先核对操作条件，执行后可回看相同条件。

**Try · 试一试**　`Add one coffee` → `$11.00`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-squareup)

<!-- gallery:end -->

## Visual evidence

A display serif and geometric labels distinguish shop identity from line-item information.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L538)

## Proposed interaction

Keep quantity, adjustments and totals aligned. Offer print and digital delivery after preview.

## Trade-off

A separate receipt wizard repeats information already present in checkout.

## Acceptance case

Adjust a quantity and compare the preview with the printed fixture. Line totals match.

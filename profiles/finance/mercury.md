# Mercury · Review incoming invoices

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md)

**待处理发票审核** — 浅色区并排发票和识别结果，字段定位原文，更正时保留原件。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L717) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L67)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mercury · DESIGN.md](../../docs/gallery/mercury-design.png)](../../docs/gallery/mercury-design.png) | [![Mercury · DESIGN.md + UX.md](../../docs/gallery/mercury-design-ux.png)](../../docs/gallery/mercury-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Correct reference` → `Reference matched`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-mercury)

<!-- gallery:end -->

## Visual evidence

Deep violet framing transitions into pale detail surfaces suited to reading documents.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L391) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L459)

## Proposed interaction

Put the invoice beside extracted values, with a link from each field to its source line.

## Trade-off

A summary total alone cannot expose a misread reference.

## Acceptance case

Correct one extracted value and confirm the source image and other fields remain unchanged.

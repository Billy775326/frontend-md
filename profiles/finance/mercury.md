# Mercury · Review incoming invoices

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md)

**待处理发票审核** — 浅色区并排发票和识别结果，字段定位原文，更正时保留原件。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Extracted text has no source beside it · 识别字段无法就近核对原件

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Mercury · Extracted text has no source beside it](../../docs/gallery/mercury-before.png) | ![Mercury · Correct reference](../../docs/gallery/mercury-ui.png) | ![Mercury · Reference matched](../../docs/gallery/mercury-ux.png) |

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

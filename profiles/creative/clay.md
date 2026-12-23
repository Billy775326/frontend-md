# Clay · Preview data enrichment

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md)

**数据补全预览** — 彩色卡标记来源，原值与候选并排，只拒绝冲突字段。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Conflicting data gets overwritten · 冲突字段只能批量覆盖

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Clay · Conflicting data gets overwritten](../../docs/gallery/clay-before.png) | ![Clay · Keep original city](../../docs/gallery/clay-ui.png) | ![Clay · City preserved](../../docs/gallery/clay-ux.png) |

**Try · 试一试**　`Keep original city` → `City preserved`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-creative)

<!-- gallery:end -->

## Visual evidence

Rounded headings, saturated feature cards and playful illustrations distinguish inputs on white.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L379) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L426)

## Proposed interaction

Give each provider a distinct source card. Show proposed additions beside original values before applying them.

## Trade-off

Automatic overwrite makes conflicting sources impossible to inspect.

## Acceptance case

Return two conflicting values for one field and keep the original without rejecting other additions.

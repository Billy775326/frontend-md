# Clay · Preview data enrichment

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md)

**数据补全预览** — 彩色卡标记来源，原值与候选并排，只拒绝冲突字段。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L621) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L20)

[Task UX.md · 专属规范](../../ux/creative/clay/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L12)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Clay · DESIGN.md](../../docs/gallery/clay-design.png)](../../docs/gallery/clay-design.png) | [![Clay · DESIGN.md + UX.md](../../docs/gallery/clay-design-ux.png)](../../docs/gallery/clay-design-ux.png) |

**UX.md**　`Conflicts only` → `1 conflict`　·　Undo / 返回　`All fields`

Separate missing values from conflicts before applying supplier data. Focus on the conflicting city without discarding the new headcount. 用冲突筛选只看两个不同的城市，保留原城市后仍可核对补齐的人数。

**Try · 试一试**　`Keep original city` → `City preserved`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-clay)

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

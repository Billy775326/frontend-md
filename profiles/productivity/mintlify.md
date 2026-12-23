# Mintlify · Try an API example

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md)

**接口文档试用** — 密集文档并列参数与示例，切换语言时保留已填参数。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L549) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L95)

[UX.md · 体验设计与取舍](../../ux/productivity/mintlify/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L108)

An integrator porting a request to Python needs the same result limit in both snippets.

**给参与者的任务**　把一个限定返回数量的请求改写为 Python。怎样确认两种语言请求的记录数相同？

**试走路径**　限制为十条，切到 Python，回 JavaScript，核对参数后恢复默认。

Both images follow **Python**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L71)　`Limit to 10` → `Python` → `JavaScript` → `Restore 25`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mintlify · DESIGN.md](../../docs/gallery/mintlify-design.png)](../../docs/gallery/mintlify-design.png) | [![Mintlify · DESIGN.md + UX.md](../../docs/gallery/mintlify-design-ux.png)](../../docs/gallery/mintlify-design-ux.png) |

**UX.md**　`Limit to 10` → `10 documents`　·　Undo / 返回　`Restore 25`

Keep the request limit outside the language switch. Update the displayed parameter and active language snippet from the same value. 文档参数与代码示例共用同一数值，切换编程语言时保留已选条数。

**Try · 试一试**　`Python` → `client.list`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-mintlify)

<!-- gallery:end -->

## Visual evidence

An atmospheric introduction transitions to dense technical documentation.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md?plain=1#L549) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md?plain=1#L606)

## Proposed interaction

Keep parameter definitions beside an editable example and response. Preserve inputs when changing code languages.

## Trade-off

Opening a separate sandbox loses the documentation context.

## Acceptance case

Change the language with a custom parameter and verify the new snippet carries it across.

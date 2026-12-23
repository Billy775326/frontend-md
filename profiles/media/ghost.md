# Ghost · Review a newsletter draft

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md)

**邮件简报审稿** — 正文与发送区分离，测试投递和全量发送显示不同受众与状态。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L869) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L46)

[Task UX.md · 专属规范](../../ux/media/ghost/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L72)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Ghost · DESIGN.md](../../docs/gallery/ghost-design.png)](../../docs/gallery/ghost-design.png) | [![Ghost · DESIGN.md + UX.md](../../docs/gallery/ghost-design-ux.png)](../../docs/gallery/ghost-design-ux.png) |

**UX.md**　`Audit recipients` → `0 of 1,208`　·　Undo / 返回　`Close audit`

Separate test delivery from the subscriber count. Keep the full audience visibly pending after the editor receives the test. 核对测试与正式收件范围，试发后订阅者投递数仍为零。

**Try · 试一试**　`Send test` → `Preview sent to editor`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-ghost)

<!-- gallery:end -->

## Visual evidence

Bold editorial headings and contrasting slate bands separate reading from compact black actions.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md?plain=1#L558) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md?plain=1#L623)

## Proposed interaction

Keep the reading column clean. Place audience and test delivery in a separate review strip before sending.

## Trade-off

An identical button for test and full delivery obscures audience scope.

## Acceptance case

Send a fixture preview to one address. Subscriber delivery remains pending and clearly distinct.

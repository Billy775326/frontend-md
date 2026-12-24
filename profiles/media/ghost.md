# Ghost · Review a newsletter draft

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md)

**邮件简报审稿** — 正文与发送区分离，测试投递和全量发送显示不同受众与状态。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/ghost/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-ghost) · [Run locally · 离线试用](../../examples/gallery/README.md)

An editor testing a newsletter needs confirmation that subscribers have yet to receive it.

**Same action · 同一步操作**　`Send test` → `Preview sent to editor`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Ghost · DESIGN.md](../../docs/gallery/ghost-design.png)](../../docs/gallery/ghost-design.png) | [![Ghost · DESIGN.md + UX.md](../../docs/gallery/ghost-design-ux.png)](../../docs/gallery/ghost-design-ux.png) |

Separate test delivery from the subscriber count. Keep the full audience visibly pending after the editor receives the test. 核对测试与正式收件范围，试发后订阅者投递数仍为零。

### Try it · 试一试

**给参与者的任务**　正式发给订阅者之前先给编辑看一封。现在分别有多少人收到了邮件？

**试走路径**　发送测试邮件，核对正式受众计数，再重置测试。

`Send test` → `Audit recipients` → `Close audit` → `Reset test`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Audit recipients` → `0 of 1,208`　·　Undo / 返回　`Close audit`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L869) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L34) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L49) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L28)

</details>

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

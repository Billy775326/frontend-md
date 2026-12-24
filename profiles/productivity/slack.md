# Slack · Reply inside a channel thread

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md)

**频道内回复讨论串** — 深紫区标明频道，回复框紧贴原消息，切换讨论串分别保留草稿，转发到频道需明确选择。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/slack/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-slack) · [Run locally · 离线试用](../../examples/gallery/README.md)

A contributor drafting two replies must know whether a message will reach the thread or the entire channel.

**Same action · 同一步操作**　`Sprint notes` → `Thread 2`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Slack · DESIGN.md](../../docs/gallery/slack-design.png)](../../docs/gallery/slack-design.png) | [![Slack · DESIGN.md + UX.md](../../docs/gallery/slack-design-ux.png)](../../docs/gallery/slack-design-ux.png) |

Preview channel sharing for one thread only. Keep each recipient and draft separate, and require a fresh decision after a thread switch. 只预览当前讨论串转到频道的内容，切换时关闭预览，分别保留给 Evan 和 Mina 的草稿。

### Try it · 试一试

**给参与者的任务**　分别给两个讨论写不同回复。其中一条考虑发到频道，切回另一条后说明谁会看到它。

**试走路径**　预览第一条的频道分享，换到冲刺讨论，核对收件人，再回到发布计划。

`Preview channel share` → `Sprint notes` → `Launch plan` → `Preview channel share`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview channel share` → `Evan → #product`　·　Undo / 返回　`Cancel preview`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L589) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L170) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L194) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L120)

</details>

<!-- gallery:end -->

## Visual evidence

Aubergine anchors the workspace, with pale lavender contrast and blue inline references.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md?plain=1#L320) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md?plain=1#L366)

## Proposed interaction

Keep the parent message above the thread composer. Separate replying in the thread from explicitly sharing a reply to the channel.

## Trade-off

A single unlabeled composer can send a private draft to a wider audience than intended.

## Acceptance case

Switch between two threads with unsent drafts. Each draft returns under the correct parent and channel sharing stays off.

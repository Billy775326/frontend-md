# Slack · Reply inside a channel thread

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md)

**频道内回复讨论串** — 深紫区标明频道，回复框紧贴原消息，切换讨论串分别保留草稿，转发到频道需明确选择。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L589) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L182)

[Task UX.md · 专属规范](../../ux/productivity/slack/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L209)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Slack · DESIGN.md](../../docs/gallery/slack-design.png)](../../docs/gallery/slack-design.png) | [![Slack · DESIGN.md + UX.md](../../docs/gallery/slack-design-ux.png)](../../docs/gallery/slack-design-ux.png) |

**UX.md**　`Preview channel share` → `Evan → #product`　·　Undo / 返回　`Cancel preview`

Preview channel sharing for one thread only. Keep each recipient and draft separate, and require a fresh decision after a thread switch. 只预览当前讨论串转到频道的内容，切换时关闭预览，分别保留给 Evan 和 Mina 的草稿。

**Try · 试一试**　`Sprint notes` → `Thread 2`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-slack)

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

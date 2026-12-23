# Slack · Reply inside a channel thread

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md)

**频道内回复讨论串** — 深紫区标明频道，回复框紧贴原消息，切换讨论串分别保留草稿，转发到频道需明确选择。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Reply destination is ambiguous · 回复框未标明接收范围

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Slack · Reply destination is ambiguous](../../docs/gallery/slack-before.png) | ![Slack · Sprint notes](../../docs/gallery/slack-ui.png) | ![Slack · Thread 2](../../docs/gallery/slack-ux.png) |

**Try · 试一试**　`Sprint notes` → `Thread 2`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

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

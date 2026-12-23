# Intercom · Hand a case to support

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md)

**客服会话转接** — 暖白对话区旁预览接收方与转交摘要，取消时分别保留内外草稿。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Handoff hides what gets shared · 转接前看不到共享范围

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Intercom · Handoff hides what gets shared](../../docs/gallery/intercom-before.png) | ![Intercom · Cancel transfer](../../docs/gallery/intercom-ui.png) | ![Intercom · Transfer canceled](../../docs/gallery/intercom-ux.png) |

**Try · 试一试**　`Cancel transfer` → `Transfer canceled`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

<!-- gallery:end -->

## Visual evidence

Soft cream, charcoal text and vivid orange give the main decision clear priority.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md?plain=1#L408)

## Proposed interaction

Keep the transcript beside a short handoff summary. Show recipient and included messages before transfer.

## Trade-off

An instant transfer button may pass an incomplete conversation.

## Acceptance case

Cancel a transfer and verify the draft summary and unsent customer reply remain separate.

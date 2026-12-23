# Intercom · Hand a case to support

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md)

**客服会话转接** — 暖白对话区旁预览接收方与转交摘要，取消时分别保留内外草稿。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L525) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L65)

[Task UX.md · 专属规范](../../ux/productivity/intercom/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L79)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Intercom · DESIGN.md](../../docs/gallery/intercom-design.png)](../../docs/gallery/intercom-design.png) | [![Intercom · DESIGN.md + UX.md](../../docs/gallery/intercom-design-ux.png)](../../docs/gallery/intercom-design-ux.png) |

**UX.md**　`Preview customer message` → `Customer preview`　·　Undo / 返回　`Back to handoff`

Isolate the customer view from the internal handoff. Render only the current unsent customer reply and restore both drafts on return. 切到客户可见预览时只显示对外回复，内部联系摘要留在原处，返回后分别恢复。

**Try · 试一试**　`Cancel transfer` → `Transfer canceled`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-intercom)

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

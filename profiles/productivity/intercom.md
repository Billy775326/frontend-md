# Intercom · Hand a case to support

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md)

**客服会话转接** — 暖白对话区旁预览接收方与转交摘要，取消时分别保留内外草稿。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/intercom/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-intercom) · [Run locally · 离线试用](../../examples/gallery/README.md)

A support agent reconsidering a handoff must keep the private summary separate from the customer reply.

**Same action · 同一步操作**　`Cancel transfer` → `Transfer canceled`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Intercom · DESIGN.md](../../docs/gallery/intercom-design.png)](../../docs/gallery/intercom-design.png) | [![Intercom · DESIGN.md + UX.md](../../docs/gallery/intercom-design-ux.png)](../../docs/gallery/intercom-design-ux.png) |

Isolate the customer view from the internal handoff. Render only the current unsent customer reply and restore both drafts on return. 切到客户可见预览时只显示对外回复，内部联系摘要留在原处，返回后分别恢复。

### Try it · 试一试

**给参与者的任务**　先写一段内部交接信息和一段给客户的回复。放弃交接后，哪些内容可能让客户看到？

**试走路径**　取消转交，预览客户会看到的内容，再回到转交界面核对草稿。

`Cancel transfer` → `Preview customer message` → `Back to handoff` → `Review transfer`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview customer message` → `Customer preview`　·　Undo / 返回　`Back to handoff`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L525) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L65) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L79) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L48)

</details>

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

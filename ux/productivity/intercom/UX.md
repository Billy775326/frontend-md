# Intercom · Hand a case to support

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md?plain=1#L408)

**给参与者的任务**　先写一段内部交接信息和一段给客户的回复。放弃交接后，哪些内容可能让客户看到？

## 客服会话转接 · User decision

A support agent reconsidering a handoff must keep the private summary separate from the customer reply.

**体验目标**　暖白对话区旁预览接收方与转交摘要，取消时分别保留内外草稿。

## Journey · 操作路径

**试走路径**　取消转交，预览客户会看到的内容，再回到转交界面核对草稿。

`Cancel transfer` → `Preview customer message` → `Back to handoff` → `Review transfer`

After **Preview customer message** look for `Unsent`.

## Transfer and evaluation · 迁移与验证

Ask an agent to switch between two delivery cases, cancel a handoff and identify the exact text intended for each customer. Any private phrase or reply from the other case in preview fails the exercise. In production also verify the outgoing payload and recipient permissions.

请客服在两张配送工单间切换，取消交接并指出每位客户将看到的文字。预览出现任何内部内容或其他工单的回复即失败。正式接入时还需核对发送载荷与接收权限。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the handoff recipient beside the warm conversation preview. An external message must start from its own draft after cancelling an internal transfer. See [handoff and preview states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/intercom/DESIGN.md).

转交预览紧邻接收人，取消后内外草稿仍隔离。

## Design preservation · 视觉保护

Soft cream, charcoal text and vivid orange give the main decision clear priority.

Keep the transcript beside a short handoff summary. Show recipient and included messages before transfer.

**Trade-off** — An instant transfer button may pass an incomplete conversation.

## Separate private notes

Isolate the customer view from the internal handoff. Render only the current unsent customer reply and restore both drafts on return.

Scope drafts by case and audience. If transfer fails, retain the private summary without leaking it into the customer composer. On narrow screens name the audience above each editor.

**交互取舍**　切到客户可见预览时只显示对外回复，内部联系摘要留在原处，返回后分别恢复。

## Case, audience and transfer state · 工单、受众与交接状态

1. Store the reply, private note, team and transfer state per case. An empty note blocks only handoff. A blank reply remains blank in preview and never inherits the private note.
2. In the UX edition render only the unsent reply as the message in customer preview. Remove the handoff editor and other cases from that view. Back or Escape restores the previous step and focuses the preview trigger.
3. Before confirmation show the team, one included customer message, the internal note and the excluded reply. Editing or changing teams requires a fresh review. Cancel keeps both drafts, clears pending failure simulation and focuses Review transfer.
4. Failure preserves ownership and both drafts. Focus Retry and allow corrections. A successful local transfer names the team and removes the commit button. Undo restores editing. No customer message or assignment leaves the browser.

### 中文操作规则

1. 按工单分别保存回复、内部摘要、团队和交接状态。摘要为空仅阻止转交。回复为空时预览保持空状态，绝不回填内部摘要。
2. 体验版的客户预览只使用未发送回复作为消息正文。移除交接编辑器和其他工单。返回或按 Escape 恢复原步骤并聚焦预览入口。
3. 确认前列明团队、包含的一条客户消息与内部摘要，以及排除的回复。编辑或更换团队后重新复核。取消保留两份草稿，清除待触发的失败模拟并聚焦重新查看交接的按钮。
4. 失败后保留归属和两份草稿，聚焦重试并允许修正。模拟转交成功后显示接收团队，移除提交按钮。撤销恢复编辑。示例不会向外发送消息或分派工单。

[Example · 示例实现](../../../examples/gallery/intercom.js) · [Browser checks · 浏览器验证](../../../tests/intercom.mjs)

## Acceptance

Cancel a transfer and verify the draft summary and unsent customer reply remain separate.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#intercom`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Cancel transfer** and check for **Transfer canceled**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview customer message**. Look for **Customer preview**.
3. Use **Back to handoff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-intercom) · [Profile](../../../profiles/productivity/intercom.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

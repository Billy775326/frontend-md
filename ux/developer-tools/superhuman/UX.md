# Superhuman · Process an inbox

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md?plain=1#L291) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md?plain=1#L335)

**给参与者的任务**　归档最后一封发票后列表空了。说明发票去了哪里，再把它放回原处。

## 收件箱快速处理 · User decision

A bookkeeper archives the last invoice and needs to know where it went before undoing.

**体验目标**　浅色阅读面保留当前邮件，快捷归档后即使列表为空也能撤销。

## Journey · 操作路径

**试走路径**　归档最后一封账单，在全部邮件确认位置，撤销并检查发件人。

`Archive` → `Check All mail` → `Undo archive`

After **Check All mail** look for `Archived` · After **Undo archive** look for `North Studio`.

## Transfer and evaluation · 迁移与验证

Archive Paper Club from All invoices, then North Studio from Unread only. Ask the reviewer to recover Paper Club first. If they restore North Studio or lose the filter, revisit the sender and return destination on the receipt. 先在全部发票归档 Paper Club，再在未读视图归档 North Studio。请参与者先恢复 Paper Club。若选错邮件或丢失筛选，应重新检查回执中的发件人和恢复位置。

## Control choice and limits · 控件与适用边界

[Queue decisions · 队列处理](../../../patterns/tables/queue.md)　Keep undo in the reading surface when archiving the final message. Changing mailbox should identify the original mailbox before restoring anything. See [mailbox states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/superhuman/DESIGN.md).

末封归档后仍可撤销，跨邮箱时标明恢复位置。

## Design preservation · 视觉保护

A violet introductory surface gives way to a quiet white reading area with restrained tabs.

Keep the active message readable while offering keyboard archive and an immediate undo near the count.

**Trade-off** — Persistent action strips on every message interrupt scanning sender and subject.

## Recover the archived message

Expose the archived message in All mail even when the current invoice list is empty. Undo must restore its unread place.

After archive transfer focus to the next message or an empty-state undo. On sync failure restore the original thread at its prior position and retain the filter.

**交互取舍**　归档后可在全部邮件中找回原信，列表清空时也保留撤销入口。

## Reconcile two invoices · 核对两封发票

1. Start with the last unread invoice, North Studio NS-031. All invoices includes the read Paper Club PC-114. Inspect the amount and expand the service and due date without changing read status. Associate the open detail with its invoice ID.
2. Archive removes only the selected message from Invoices. Focus the remaining row or Undo archive when the queue empties. Keep undo available throughout the session, including after returning from the guide. The inbox receipt refers to the most recent outstanding archive.
3. In the enhanced edition, Check All mail opens that archive or the current message. Choosing another sender updates the receipt. An unarchived message has no undo action. Back to invoices or Escape leaves the filtered queue unchanged.
4. Undo in All mail restores the selected archive, even out of order. Return to the filter saved at archive time, preserve chronological order and focus the restored sender. With focus inside the enhanced mailbox, E archives and Z undoes the visible receipt. Ignore modified keys, composition and auto-repeat.
5. Fail next sync rejects one archive or undo locally. Keep the prior count, message, filter and history. Name the failed action, retain focus and allow retry. Both editions use fictional mail in memory. Reload starts a new session.

### 中文操作规则

1. 初始未读视图只剩 North Studio 的 NS-031。切到全部发票还能看到已读的 Paper Club PC-114。核对金额、展开服务与到期日时保持已读状态，展开内容按发票编号关联。
2. 归档只移出当前邮件，焦点落在剩余行。列表清空时聚焦撤销。当前会话中持续提供撤销，查看指南后仍能恢复。收件箱回执对应最近一封尚未恢复的归档。
3. 增强版的全部邮件优先打开最近归档，否则打开当前邮件。切换发件人后回执跟随选中项，未归档邮件没有撤销操作。返回或按 Esc 时保留原筛选和队列。
4. 从全部邮件撤销时只恢复选中的归档，可不按归档顺序操作。返回归档时的筛选，按原时间顺序排列并聚焦恢复行。焦点在增强版邮箱内时用 E 归档，Z 撤销当前回执。忽略组合键、输入法组字和长按重复。
5. 启用模拟失败后，下一次归档或撤销在本地失败。保留原计数、邮件、筛选与历史，指明失败动作并保留焦点供重试。两版均使用内存里的虚构邮件，刷新后重新开始。

[Mailbox implementation · 收件箱实现](../../../examples/gallery/superhuman.js) · [Browser checks · 浏览器验证](../../../tests/superhuman.mjs)

## Acceptance

Archive the last filtered message and undo from the empty state. Restore the original selection.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#superhuman`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Archive** and check for **No invoices left**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check All mail**. Look for **All mail · North Studio**.
3. Use **Back to invoices** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-superhuman) · [Profile](../../../profiles/developer-tools/superhuman.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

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

For support inboxes distinguish resolution from deletion. Ask where a colleague could still find the message.

## Control choice and limits · 控件与适用边界

[Queue decisions · 队列处理](../../../patterns/tables/queue.md)　Keep undo in the reading surface when archiving the final message. Changing mailbox should identify the original mailbox before restoring anything.

末封归档后仍可撤销，跨邮箱时标明恢复位置。

## Design preservation · 视觉保护

A violet introductory surface gives way to a quiet white reading area with restrained tabs.

Keep the active message readable while offering keyboard archive and an immediate undo near the count.

**Trade-off** — Persistent action strips on every message interrupt scanning sender and subject.

## Recover the archived message

Expose the archived message in All mail even when the current invoice list is empty. Undo must restore its unread place.

After archive transfer focus to the next message or an empty-state undo. On sync failure restore the original thread at its prior position and retain the filter.

**交互取舍**　归档后可在全部邮件中找回原信，列表清空时也保留撤销入口。

## Acceptance

Archive the last filtered message and undo from the empty state. Restore the original selection.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#superhuman`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Archive** and check for **No invoices left**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check All mail**. Look for **All mail · North Studio**.
3. Use **Back to invoices** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-superhuman) · [Profile](../../../profiles/developer-tools/superhuman.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

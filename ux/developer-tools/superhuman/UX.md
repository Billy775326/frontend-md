# Superhuman · Process an inbox

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md?plain=1#L291) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md?plain=1#L335)

**收件箱快速处理**　浅色阅读面保留当前邮件，快捷归档后即使列表为空也能撤销。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#superhuman`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Archive** and check for **No invoices left**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check All mail**. Look for **All mail · North Studio**.
3. Use **Back to invoices** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-superhuman) · [Profile](../../../profiles/developer-tools/superhuman.md) · [All UX specs](../../README.md#developer-tools)

# Cursor · Review a suggested patch

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L415)

**代码补丁审查**　暖白背景弱化未改行，按差异块采纳或拒绝，避免整文件替换。

## Design fit

Warm cream and soft near-black type leave contrast available for code changes.

Keep unchanged lines quiet. Let the reviewer accept a hunk in place and inspect the remaining diff.

**Trade-off** — A single full-file replacement hides unrelated edits.

## Keep edits independent

Make the unit edit independently rejectable. Recompute pending edits per hunk so accepting a size change cannot silently change the unit.

Tab between hunks in document order. On conflicts preserve the unapplied suggestion and offer a fresh diff against current text. Never roll back a neighboring accepted hunk.

**交互取舍**　逐块处理建议，拒绝单位修改后仍能采纳尺寸修改，计数跟随两项决定。

## Acceptance

Reject one of two hunks and verify that only the accepted lines change.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cursor`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Accept first change** and check for **1 remaining**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reject unit change**. Look for **Unit retained**.
3. Use **Reopen unit suggestion** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cursor) · [Profile](../../../profiles/developer-tools/cursor.md) · [All UX specs](../../README.md#developer-tools)

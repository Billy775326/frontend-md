# Cursor · Review a suggested patch

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L415)

**给参与者的任务**　只接受数值整理，保留相对单位。撤销数值改动后，单位还受你刚才的选择控制吗？

## 代码补丁审查 · User decision

A developer accepts a numeric cleanup but must keep relative units in a stylesheet.

**体验目标**　暖白背景弱化未改行，按差异块采纳或拒绝，避免整文件替换。

## Journey · 操作路径

**试走路径**　拒绝单位修改，采纳数字修改，撤销数字后核对单位仍为 em。

`Reject unit change` → `Accept first change` → `Undo first change`

After **Accept first change** look for `All reviewed` · After **Undo first change** look for `Unit retained`.

## Transfer and evaluation · 迁移与验证

Apply to translation segments with stable IDs. Inspect the final file for an accidental unit replacement.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Offer apply inside the warm diff hunk. Couple related changes when accepting just one would leave an unresolved reference.

按差异块采纳，相互依赖的修改需成组检查。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cursor`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Accept first change** and check for **1 remaining**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reject unit change**. Look for **Unit retained**.
3. Use **Reopen unit suggestion** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cursor) · [Profile](../../../profiles/developer-tools/cursor.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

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

Give a developer the width change without naming the desired button. Ask what happens when the label font grows. Compare the downloaded source with the answer and count unintended unit changes. If a new size only works with a matching unit, group those edits and test the combined result.

只说明宽度目标，让开发者预测字号增大时的变化，再核对实际下载文件，记录意外的单位替换。若新尺寸依赖新单位，应将两项作为一组验收。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Offer apply inside the warm diff hunk. Couple related changes when accepting just one would leave an unresolved reference. See [patch control states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/cursor/DESIGN.md).

按差异块采纳，相互依赖的修改需成组检查。

## Design preservation · 视觉保护

Warm cream and soft near-black type leave contrast available for code changes.

Keep unchanged lines quiet. Let the reviewer accept a hunk in place and inspect the remaining diff.

**Trade-off** — A single full-file replacement hides unrelated edits.

## Keep edits independent

Make the unit edit independently rejectable. Recompute pending edits per hunk so accepting a size change cannot silently change the unit.

Tab between hunks in document order. On conflicts preserve the unapplied suggestion and offer a fresh diff against current text. Never roll back a neighboring accepted hunk.

**交互取舍**　逐块处理建议，拒绝单位修改后仍能采纳尺寸修改，计数跟随两项决定。

## A label that follows its font · 随字号变化的标签

The [fictional Atlas file](../../../examples/gallery/cursor.js) starts at 10em. A suggested patch changes the number to 12 and separately proposes px. The task is to widen a label while keeping it responsive to font size.

| Decision | DESIGN.md | DESIGN.md + UX.md |
| --- | --- | --- |
| Keep the current unit | Apply the size and leave the unit pending. Inspect the file to check the result. | Reject the unit suggestion independently. Mark the decision complete and allow reopening. |
| Predict width | Read the expression in the file. | Adjust the label font from 12 to 20 px using touch or arrow keys. With size 12, the relative width grows from 144 to 240 px. The fixed width stays at 12 px. |
| Recover a local edit | Simulate a local change to 11 and refresh the stale size diff before accepting 12. | Keep the other decision and font setting while refreshing. Undo restores 11 and recomputes the preview. |

虚构的 Atlas 文件初始宽度为 10em。建议分别把数字改成 12、把单位换成 px。基础版可只采纳数值，保持单位待处理。增强版可明确拒绝并重新打开单位建议。字号从 12 增至 20 像素时，12em 从 144 像素增至 240 像素，12px 保持不变。

1. Count only undecided edits. Keep focus on the control that now reverses the decision. Rejecting a suggestion keeps the working value and disables acceptance until reopened.
2. On a local size edit, block applying the stale suggestion. Show the current file immediately. Refresh only the affected diff and focus its accept action. Undo restores the latest local size.
3. Keep Inspect file and Download format.ts in sync, even during a conflict. Escape closes the inspector and restores its trigger. Pending edits and font settings never enter the download. A reload starts a fresh local trial.

**操作与恢复**

1. 只统计待处理项，决定后焦点留在对应的撤销或重新打开按钮。拒绝后保留工作值，重新打开才能采纳。
2. 本地数字被修改后，暂停采纳旧建议。立即显示最新文件。仅刷新受影响的差异，焦点回到采纳按钮，撤销时恢复最新本地数字。
3. 展开文件和下载内容始终一致，包括冲突期间。Escape 收起文件并恢复焦点。未处理建议和预览字号不写入下载文件。刷新页面重置试用。

## Acceptance

Reject one of two hunks and verify that only the accepted lines change. Reject the unit, apply 12 and verify 12em in the [download check](../../../tests/cursor.mjs). Undo the size and verify 10em with the unit still rejected. Next accept px, simulate a local edit, refresh, accept and undo the size. Expect 11px.

拒绝单位后采纳 12，检查下载结果为 12em。撤销数字后应恢复 10em，单位仍为已拒绝。再采纳 px，模拟本地编辑、刷新、采纳并撤销数字，结果应为 11px。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cursor`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Accept first change** and check for **1 remaining**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reject unit change**. Look for **Unit retained**.
3. Use **Reopen unit suggestion** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cursor) · [Profile](../../../profiles/developer-tools/cursor.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

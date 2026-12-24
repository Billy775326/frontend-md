# Cursor · Review a suggested patch

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md)

**代码补丁审查** — 暖白背景弱化未改行，按差异块采纳或拒绝，避免整文件替换。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/cursor/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-cursor) · [Run locally · 离线试用](../../examples/gallery/README.md)

A developer accepts a numeric cleanup but must keep relative units in a stylesheet.

**Same action · 同一步操作**　`Accept first change` → `1 remaining`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Cursor · DESIGN.md](../../docs/gallery/cursor-design.png)](../../docs/gallery/cursor-design.png) | [![Cursor · DESIGN.md + UX.md](../../docs/gallery/cursor-design-ux.png)](../../docs/gallery/cursor-design-ux.png) |

Make the unit edit independently rejectable. Recompute pending edits per hunk so accepting a size change cannot silently change the unit. 逐块处理建议，拒绝单位修改后仍能采纳尺寸修改，计数跟随两项决定。

### Try it · 试一试

**给参与者的任务**　只接受数值整理，保留相对单位。撤销数值改动后，单位还受你刚才的选择控制吗？

**试走路径**　拒绝单位修改，采纳数字修改，撤销数字后核对单位仍为 em。

`Reject unit change` → `Accept first change` → `Undo first change`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Reject unit change` → `Unit retained`　·　Undo / 返回　`Reopen unit suggestion`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L205) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L11) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L16) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L10)

</details>

<!-- gallery:end -->

## Visual evidence

Warm cream and soft near-black type leave contrast available for code changes.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L415)

## Proposed interaction

Keep unchanged lines quiet. Let the reviewer accept a hunk in place and inspect the remaining diff.

## Trade-off

A single full-file replacement hides unrelated edits.

## Acceptance case

Reject one of two hunks and verify that only the accepted lines change.

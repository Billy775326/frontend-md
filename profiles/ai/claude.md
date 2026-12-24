# Claude · Revise a long draft

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md)

**长文协作修改** — 暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/claude/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-claude) · [Run locally · 离线试用](../../examples/gallery/README.md)

Read the draft, accept the first edit and decline the second. Undo just the second decision, then check the proposed wording in the reading preview.

**Same action · 同一步操作**　`Accept revision` → `Revision accepted`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Claude · DESIGN.md](../../docs/gallery/claude-design.png)](../../docs/gallery/claude-design.png) | [![Claude · DESIGN.md + UX.md](../../docs/gallery/claude-design-ux.png)](../../docs/gallery/claude-design-ux.png) |

Give the editor a clean reading pass between reviewing the diff and accepting it. Protect both surrounding sentences and keep undo within the passage. 在原段落里切换修订标记和连读预览。通读不等于采纳，采纳后仍可撤回。

### Try it · 试一试

**给参与者的任务**　把渡海那句写短一些，但让叙述者始终是“我们”。如果对第二处反悔，第一处会怎样？

**试走路径**　通读预览后返回，确认尚未采纳。接受第一条、保留第二条原文，再撤销第二次决定。整个过程不应改变首尾句。

**Reset for a separate trial · 重置后另试**

**UX.md**　`Read revised paragraph` → `Reading preview`　·　Undo / 返回　`Show revision marks`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L29) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/claude.js#L1)

</details>

<!-- gallery:end -->

## Visual evidence

Cream and serif headings favor reading. Coral stands out against the darker embedded examples.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L396) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L455)

## Proposed interaction

Keep prose in a single column and reveal a before-and-after view for a selected passage. Reserve coral for accepting the revision.

## Trade-off

An accept button on every paragraph distracts from the argument.

## Acceptance case

Reject the second suggestion and verify the first accepted change survives and the cursor returns to the passage.

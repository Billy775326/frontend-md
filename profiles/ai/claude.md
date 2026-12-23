# Claude · Revise a long draft

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md)

**长文协作修改** — 暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L29) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/claude.js#L1)

[Task UX.md · 专属规范](../../ux/ai/claude/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/claude.js#L1)

Read the draft, accept the first edit and decline the second. Undo just the second decision, then check the proposed wording in the reading preview. 通读改稿，采纳第一处，拒绝第二处。只撤销第二次决定，核对预览里的文字。

Both images follow **Accept revision**. 两版截图对应同一步操作。

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Claude · DESIGN.md](../../docs/gallery/claude-design.png)](../../docs/gallery/claude-design.png) | [![Claude · DESIGN.md + UX.md](../../docs/gallery/claude-design-ux.png)](../../docs/gallery/claude-design-ux.png) |

**UX.md**　`Read revised paragraph` → `Reading preview`　·　Undo / 返回　`Show revision marks`

Give the editor a clean reading pass between reviewing the diff and accepting it. Protect both surrounding sentences and keep undo within the passage. 在原段落里切换修订标记和连读预览。通读不等于采纳，采纳后仍可撤回。

**Try · 试一试**　`Accept revision` → `Revision accepted`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-claude)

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

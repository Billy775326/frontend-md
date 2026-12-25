# Claude · Revise a long draft

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md)

**长文协作修改** — 暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/claude/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-claude) · [Run locally · 离线试用](../../examples/gallery/README.md)

Shorten the crossing sentence. Try a new ending for the paragraph, compare it with the current draft, then download only the wording you chose.

**Same action · 同一步操作**　`Accept revision` → `Revision accepted`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Claude · DESIGN.md](../../docs/gallery/claude-design.png)](../../docs/gallery/claude-design.png) | [![Claude · DESIGN.md + UX.md](../../docs/gallery/claude-design-ux.png)](../../docs/gallery/claude-design-ux.png) |

Show how each edit changes the length and the narrator’s “we”. Let the author read their own wording in context before it enters the download. 在原段落中对照字数和人称，试读自己的改写。下载只包含已确认的修改，撤销只影响所选句。

### Try it · 试一试

**给参与者的任务**　把渡海那句写短一些，但让叙述者始终是“我们”。如果对第二处反悔，第一处会怎样？

**试走路径**　采纳第一处，第二处改写为「We watched the light fade.」。在 Try in paragraph 里对照 Current draft 和 With suggestions。确认改写后再撤销第二处，下载检查第一处是否保留。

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

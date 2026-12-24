# Miro · Facilitate a board vote

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md)

**白板投票主持** — 亮黄会话栏显示余票，投票绑定白板对象，移动后票数不变。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/creative/miro/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-miro) · [Run locally · 离线试用](../../examples/gallery/README.md)

A workshop host needs a vote to follow an idea even after cards trade places.

**Same action · 同一步操作**　`Move idea B` → `now in slot 1`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Miro · DESIGN.md](../../docs/gallery/miro-design.png)](../../docs/gallery/miro-design.png) | [![Miro · DESIGN.md + UX.md](../../docs/gallery/miro-design-ux.png)](../../docs/gallery/miro-design-ux.png) |

Tie each ballot to the idea ID. Moving B changes only its slot, while undoing the vote returns exactly one credit. 投票绑定想法 B，移动位置不丢票，撤票时返还一次额度。

### Try it · 试一试

**给参与者的任务**　给想法 B 一票，再把它移到首位。收回一票以后，A 和 B 各有几票？

**试走路径**　投给 B，移到第一格，撤回一票再还原布局，核对票没有留在位置上。

`Vote for B` → `Move idea B` → `Withdraw vote` → `Undo move`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Vote for B` → `B · 5 votes`　·　Undo / 返回　`Withdraw vote`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L653) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L74) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L72) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L64)

</details>

<!-- gallery:end -->

## Visual evidence

Canary yellow stands out naturally from the open white workspace.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L535) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L591)

## Proposed interaction

Pin a session strip with time and remaining votes. Put vote controls on eligible objects with keyboard alternatives.

## Trade-off

A detached ballot of object names loses spatial meaning.

## Acceptance case

Move an object during voting. Its tally follows it and remaining votes stay accurate.

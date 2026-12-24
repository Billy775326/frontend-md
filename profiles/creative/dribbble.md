# Dribbble · Shortlist design work

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dribbble/DESIGN.md)

**设计作品初选** — 白底画廊保留收藏入口，查看作者后回到原作品与选择。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/creative/dribbble/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-dribbble) · [Run locally · 离线试用](../../examples/gallery/README.md)

A curator building a shortlist wants to check the author without losing a second saved design.

**Same action · 同一步操作**　`Save Orbit` → `2 saved`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Dribbble · DESIGN.md](../../docs/gallery/dribbble-design.png)](../../docs/gallery/dribbble-design.png) | [![Dribbble · DESIGN.md + UX.md](../../docs/gallery/dribbble-design-ux.png)](../../docs/gallery/dribbble-design-ux.png) |

Let the artist credit open from the work without losing the shortlist. Keep the saved count in view during the detour. 从作品署名进入作者视图，返回时保留搜索和收藏数量。

### Try it · 试一试

**给参与者的任务**　再收藏一件作品，看看作者的其他设计，回来后只撤销刚才那次收藏。

**试走路径**　收藏 Orbit，查看 Arun 的作品集，再返回并取消这次收藏。

`Save Orbit` → `View Arun` → `Back to results` → `Remove Orbit`

**Reset for a separate trial · 重置后另试**

**UX.md**　`View Arun` → `Arun · Identity portfolio`　·　Undo / 返回　`Back to results`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L629) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L36) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L26) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L19)

</details>

<!-- gallery:end -->

## Visual evidence

A white gallery keeps art prominent. Pink directs attention to search and dark pills carry actions.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dribbble/DESIGN.md?plain=1#L552) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dribbble/DESIGN.md?plain=1#L615)

## Proposed interaction

Put a save toggle beside each work and reveal creator details on inspection. Preserve gallery position.

## Trade-off

Persistent contact forms per tile shrink the work being judged.

## Acceptance case

Save two works with a keyboard, inspect one and return to its position with both marked.

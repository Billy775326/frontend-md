# GitHub · Follow an issue thread

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md)

**问题讨论追踪** — 细线组织讨论时间轴，直达已折叠回复时展开上下文，避免多层滚动。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/github/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-github) · [Run locally · 离线试用](../../examples/gallery/README.md)

A maintainer arriving through a link needs to understand what Jo verified in a resolved thread.

**Same action · 同一步操作**　`Reveal 2 replies` → `Comment 18`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![GitHub · DESIGN.md](../../docs/gallery/github-design.png)](../../docs/gallery/github-design.png) | [![GitHub · DESIGN.md + UX.md](../../docs/gallery/github-design-ux.png)](../../docs/gallery/github-design-ux.png) |

Keep the parent question in the timeline when jumping to the last reply. Unfold only this thread and mark the destination. 从讨论串直达最后一条回复，自动展开父级并标记落点，返回后恢复原展开状态。

### Try it · 试一试

**给参与者的任务**　有人分享了 Jo 的验证结果。她验证的是谁提出的问题，前一个回复做了什么修改？

**试走路径**　展开回复，跳至 Jo，返回讨论并折叠，确认父问题仍在。

`Reveal 2 replies` → `Jump to Jo` → `Return to thread` → `Collapse resolved thread`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Jump to Jo` → `Linked reply`　·　Undo / 返回　`Return to thread`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 02. Navigation](../../UX.md#02-navigation)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L221) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L34) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L55) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L32)

</details>

<!-- gallery:end -->

## Visual evidence

Fine grid lines frame both bright and dark sections without heavy containers.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md?plain=1#L592) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md?plain=1#L650)

## Proposed interaction

Align comments along one timeline. Link directly to a comment and collapse resolved tangents in place.

## Trade-off

Independent cards with their own scrolling fragment the conversation.

## Acceptance case

Open a link inside a collapsed discussion. Reveal the target and retain surrounding replies.

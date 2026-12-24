# Bitbucket · Approve a code change

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md)

**合并前审核** — 蓝色主操作绑定具体修订，差异区始终显示目标分支，新提交使旧确认失效。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/bitbucket/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-bitbucket) · [Run locally · 离线试用](../../examples/gallery/README.md)

A reviewer needs to know whether an approval still covers a changed timeout.

**Same action · 同一步操作**　`Load new revision` → `Approval required`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Bitbucket · DESIGN.md](../../docs/gallery/bitbucket-design.png)](../../docs/gallery/bitbucket-design.png) | [![Bitbucket · DESIGN.md + UX.md](../../docs/gallery/bitbucket-design-ux.png)](../../docs/gallery/bitbucket-design-ux.png) |

Compare the active timeout against the approved revision, with the target branch above the diff. Invalidate approval if the inspected value changes. 把当前超时值跟已批修订对齐，加载新提交后显示净变化和失效的审批。

### Try it · 试一试

**给参与者的任务**　同事昨天同意了一个超时值。今天又推了一次提交，这份同意还覆盖当前值吗？

**试走路径**　载入新修订，对照已批的 45，再回到修订七确认批准边界。

`Load new revision` → `Compare approved value` → `Compare revision 7`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare approved value` → `Approved baseline · 45`　·　Undo / 返回　`Close comparison`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L197) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L1) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L1)

</details>

<!-- gallery:end -->

## Visual evidence

Saturated blue on white singles out a decision. Framed screenshots suggest a bounded comparison area.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md?plain=1#L502) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md?plain=1#L562)

## Proposed interaction

Keep the target branch and revision above the diff. Place approval after review with unresolved comments in reach.

## Trade-off

An approval button on every file suggests a misleading scope.

## Acceptance case

Replace the revision while reviewing. The old approval cannot silently apply to new code.

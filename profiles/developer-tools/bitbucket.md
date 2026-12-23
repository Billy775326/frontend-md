# Bitbucket · Approve a code change

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md)

**合并前审核** — 蓝色主操作绑定具体修订，差异区始终显示目标分支，新提交使旧确认失效。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L197) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L1)

[Task UX.md · 专属规范](../../ux/developer-tools/bitbucket/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Bitbucket · DESIGN.md](../../docs/gallery/bitbucket-design.png)](../../docs/gallery/bitbucket-design.png) | [![Bitbucket · DESIGN.md + UX.md](../../docs/gallery/bitbucket-design-ux.png)](../../docs/gallery/bitbucket-design-ux.png) |

**UX.md**　`Compare approved value` → `Approved baseline · 45`　·　Undo / 返回　`Close comparison`

Compare the active timeout against the approved revision, with the target branch above the diff. Invalidate approval if the inspected value changes. 把当前超时值跟已批修订对齐，加载新提交后显示净变化和失效的审批。

**Try · 试一试**　`Load new revision` → `Approval required`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-bitbucket)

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

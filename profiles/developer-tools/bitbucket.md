# Bitbucket · Approve a code change

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md)

**合并前审核** — 蓝色主操作绑定具体修订，差异区始终显示目标分支，新提交使旧确认失效。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Approval scope is ambiguous · 逐文件审批却没有修订范围

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Bitbucket · Approval scope is ambiguous](../../docs/gallery/bitbucket-before.png) | ![Bitbucket · Load new revision](../../docs/gallery/bitbucket-ui.png) | ![Bitbucket · Approval required](../../docs/gallery/bitbucket-ux.png) |

**Try · 试一试**　`Load new revision` → `Approval required`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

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

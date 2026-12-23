# Sentry · Prioritize recurring errors

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md)

**重复异常分诊** — 紫色背景突出当前异常组，事件数和影响人数分列，排序保留堆栈归属。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L461) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L186)

[UX.md · 体验设计与取舍](../../ux/infrastructure/sentry/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L243)

An incident lead needs to distinguish the noisiest exception from the one affecting the most people.

**给参与者的任务**　如果先处理影响人数最多的问题，你会选哪个？当前堆栈是否属于它？

**试走路径**　比较影响范围，按用户重排，再按事件恢复，分别找出两个第一名。

Both images follow **Sort by users**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L144)　`Compare impact` → `Sort by users` → `Sort by events`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Sentry · DESIGN.md](../../docs/gallery/sentry-design.png)](../../docs/gallery/sentry-design.png) | [![Sentry · DESIGN.md + UX.md](../../docs/gallery/sentry-design-ux.png)](../../docs/gallery/sentry-design-ux.png) |

**UX.md**　`Compare impact` → `Widest reach`　·　Undo / 返回　`Close impact`

Compare frequency against reach on separate scales. Keep the active stack tied to Login even if Upload moves to the first row. 分别标出高频故障和受影响人数最多的故障，改排序时保留登录异常堆栈。

**Try · 试一试**　`Sort by users` → `Most users first`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-sentry)

<!-- gallery:end -->

## Visual evidence

Midnight violet and sharp lime create a strong focal contrast.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L411)

## Proposed interaction

Use emphasis for the active error group. Keep affected users and event counts in separate columns with a sample stack below.

## Trade-off

Ranking by raw event count alone can bury broad impact.

## Acceptance case

Sort by affected users and verify the selected stack remains tied to the group.

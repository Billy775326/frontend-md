# Sentry · Prioritize recurring errors

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md)

**重复异常分诊** — 紫色背景突出当前异常组，事件数和影响人数分列，排序保留堆栈归属。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L461) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L186)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Sentry · DESIGN.md](../../docs/gallery/sentry-design.png)](../../docs/gallery/sentry-design.png) | [![Sentry · DESIGN.md + UX.md](../../docs/gallery/sentry-design-ux.png)](../../docs/gallery/sentry-design-ux.png) |

Filter rows while keeping Tracking window nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Tracking window。无匹配时可清除条件，恢复原列表。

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

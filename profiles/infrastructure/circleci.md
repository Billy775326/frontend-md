# CircleCI · Review flaky test history

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md)

**偶发测试失败分析** — 浅灰区排列历次结果，深蓝区看日志，重试通过保留失败记录。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L349) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L17)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![CircleCI · DESIGN.md](../../docs/gallery/circleci-design.png)](../../docs/gallery/circleci-design.png) | [![CircleCI · DESIGN.md + UX.md](../../docs/gallery/circleci-design-ux.png)](../../docs/gallery/circleci-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Run again` → `Attempt 2 passed`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-circleci)

<!-- gallery:end -->

## Visual evidence

Light gray bands and deep navy panels create a natural boundary between summary and diagnostics.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md?plain=1#L495) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md?plain=1#L551)

## Proposed interaction

Line up attempts by commit and expose the selected failure output below.

## Trade-off

A single green badge for the last retry conceals earlier failures.

## Acceptance case

Rerun once successfully. The failed attempt and its log remain accessible.

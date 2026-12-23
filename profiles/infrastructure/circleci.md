# CircleCI · Review flaky test history

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md)

**偶发测试失败分析** — 浅灰区排列历次结果，深蓝区看日志，重试通过保留失败记录。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Only the last result survives · 只显示重试后的结果

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![CircleCI · Only the last result survives](../../docs/gallery/circleci-before.png) | ![CircleCI · Run again](../../docs/gallery/circleci-ui.png) | ![CircleCI · Attempt 2 passed](../../docs/gallery/circleci-ux.png) |

**Try · 试一试**　`Run again` → `Attempt 2 passed`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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

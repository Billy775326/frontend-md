# CircleCI · Review flaky test history

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md)

**偶发测试失败分析** — 浅灰区排列历次结果，深蓝区看日志，重试通过保留失败记录。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/circleci/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-circleci) · [Run locally · 离线试用](../../examples/gallery/README.md)

A CI maintainer needs to decide whether a passing retry erased evidence of a flaky checkout test.

**Same action · 同一步操作**　`Run again` → `Attempt 2 passed`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![CircleCI · DESIGN.md](../../docs/gallery/circleci-design.png)](../../docs/gallery/circleci-design.png) | [![CircleCI · DESIGN.md + UX.md](../../docs/gallery/circleci-design-ux.png)](../../docs/gallery/circleci-design-ux.png) |

Pin the failed test output to the commit. Keep the timeout available after a passing rerun for comparison. 把首轮失败输出钉在提交号下，重跑成功后仍能核对超时原因。

### Try it · 试一试

**给参与者的任务**　这次测试通过是否能证明开发者刚刚修过代码？请对照两次尝试给出理由。

**试走路径**　固定首轮日志，重跑同一提交，确认两次结果共存，回到第一次。

`Pin first log` → `Run again` → `View first attempt`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Pin first log` → `20dc · Attempt 1`　·　Undo / 返回　`Unpin log`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L349) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L17) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L17) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L10)

</details>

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

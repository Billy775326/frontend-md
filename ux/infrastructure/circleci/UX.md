# CircleCI · Review flaky test history

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md?plain=1#L495) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md?plain=1#L551)

**给参与者的任务**　这次测试通过是否能证明开发者刚刚修过代码？请对照两次尝试给出理由。

## 偶发测试失败分析 · User decision

A CI maintainer needs to decide whether a passing retry erased evidence of a flaky checkout test.

**体验目标**　浅灰区排列历次结果，深蓝区看日志，重试通过保留失败记录。

## Journey · 操作路径

**试走路径**　固定首轮日志，重跑同一提交，确认两次结果共存，回到第一次。

`Pin first log` → `Run again` → `View first attempt`

After **Run again** look for `Attempt 2 passed` · After **View first attempt** look for `Attempt 1`.

## Transfer and evaluation · 迁移与验证

In batch testing bind artifacts to attempt IDs. Count retries people mistake for a code fix.

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Open the previous failure from its pale history row while a retry runs. A new commit starts another comparison group even on the same branch.

重试保留旧失败入口，新提交重新分组。

## Design preservation · 视觉保护

Light gray bands and deep navy panels create a natural boundary between summary and diagnostics.

Line up attempts by commit and expose the selected failure output below.

**Trade-off** — A single green badge for the last retry conceals earlier failures.

## Retain attempt history

Pin the failed test output to the commit. Keep the timeout available after a passing rerun for comparison.

Distinguish an attempt from its commit. A pending retry must disable duplicate starts for this test. On failure keep the earlier output readable and return focus to the retry result.

**交互取舍**　把首轮失败输出钉在提交号下，重跑成功后仍能核对超时原因。

## Acceptance

Rerun once successfully. The failed attempt and its log remain accessible.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#circleci`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Run again** and check for **Attempt 2 passed**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Pin first log**. Look for **20dc · Attempt 1**.
3. Use **Unpin log** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-circleci) · [Profile](../../../profiles/infrastructure/circleci.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

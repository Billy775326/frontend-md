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

Ask whether attempt 2 proves that checkout was fixed. The reviewer should cite the same commit on both logs and distinguish the five-second timeout from the later pass. If they cite a new revision, revisit the run identifiers. 请参与者判断第二次通过能否证明结账问题已修复。应能指出两份日志的提交相同，并区分五秒超时与后来的通过。若误认为换了提交，应加强运行编号。

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Open the previous failure from its pale history row while a retry runs. A new commit starts another comparison group even on the same branch. See [attempt states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/circleci/DESIGN.md).

重试保留旧失败入口，新提交重新分组。

## Design preservation · 视觉保护

Light gray bands and deep navy panels create a natural boundary between summary and diagnostics.

Line up attempts by commit and expose the selected failure output below.

**Trade-off** — A single green badge for the last retry conceals earlier failures.

## Retain attempt history

Pin the failed test output to the commit. Keep the timeout available after a passing rerun for comparison.

Distinguish an attempt from its commit. A pending retry must disable duplicate starts for this test. On failure keep the earlier output readable and return focus to the retry result.

**交互取舍**　把首轮失败输出钉在提交号下，重跑成功后仍能核对超时原因。

## Keep the first timeout · 保留首轮超时

1. Both versions start with checkout.spec.ts timing out after five seconds. Run again appends a passing sample for the same commit. Keep the first attempt addressable by its own ID. These are local fixtures with no CI connection.
2. The enhanced edition can pin the first failure. Selecting another attempt keeps both logs available. Unpin or press Escape to collapse the comparison. With no pin, show the first failure summary when reading another attempt.
3. Choose Hold next retry and start a run. Disable duplicate starts for that commit and test. Keep earlier logs available. Complete, fail or cancel the held run in place and return focus to its row. A cancellation stays in history without increasing the pass or failure count.
4. Use Up, Down, Home and End within history. Change the selected row and output together. Visiting Test context preserves the selection and pending state.
5. The two sample commits share main but keep independent attempts, selection and pins. A passing retry on unchanged code gives a mixed result. It cannot establish a fix or identify the root cause.

### 中文操作规则

1. 两版从 checkout.spec.ts 等待五秒后超时开始。重跑在同一提交下追加通过的样本，首轮仍可按独立编号查看。示例使用本地数据，未连接 CI 服务。
2. 增强版可固定首次失败。切换尝试时同时保留两份日志，取消固定或按 Esc 收起对比。未固定时查看其他尝试也保留首次失败摘要。
3. 启用挂起后重跑，同一提交和测试禁止重复启动，旧日志仍可查阅。模拟通过、失败或取消后原位更新并聚焦该行。取消记录保留，不计入通过或失败次数。
4. 使用上下方向键、Home 和 End 时，选中行和输出同步切换。查看测试说明后保留选择与挂起状态。
5. 同一主分支下两个提交分别保留尝试、选择和固定状态。相同代码有失败也有通过，单次重跑通过无法证明已经修复或确定根因。

[History implementation · 示例实现](../../../examples/gallery/circleci.js) · [Browser checks · 浏览器验证](../../../tests/circleci.mjs)

## Acceptance

Rerun once successfully. The failed attempt and its log remain accessible.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#circleci`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Run again** and check for **Attempt 2 passed**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Pin first log**. Look for **20dc · Attempt 1**.
3. Use **Unpin log** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-circleci) · [Profile](../../../profiles/infrastructure/circleci.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

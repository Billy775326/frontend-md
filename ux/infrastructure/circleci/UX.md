# CircleCI · Review flaky test history

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md?plain=1#L495) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md?plain=1#L551)

**偶发测试失败分析**　浅灰区排列历次结果，深蓝区看日志，重试通过保留失败记录。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#circleci`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Run again** and check for **Attempt 2 passed**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Pin first log**. Look for **20dc · Attempt 1**.
3. Use **Unpin log** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-circleci) · [Profile](../../../profiles/infrastructure/circleci.md) · [All UX specs](../../README.md#infrastructure)

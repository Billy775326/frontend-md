# Sentry · Prioritize recurring errors

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L411)

**重复异常分诊**　紫色背景突出当前异常组，事件数和影响人数分列，排序保留堆栈归属。

## Design fit

Midnight violet and sharp lime create a strong focal contrast.

Use emphasis for the active error group. Keep affected users and event counts in separate columns with a sample stack below.

**Trade-off** — Ranking by raw event count alone can bury broad impact.

## Track a selected issue

Compare frequency against reach on separate scales. Keep the active stack tied to Login even if Upload moves to the first row.

Keep count units in column headers. On a refresh that removes a group, mark the pinned trace as historical. Keyboard sorting must leave the same issue selected.

**交互取舍**　分别标出高频故障和受影响人数最多的故障，改排序时保留登录异常堆栈。

## Acceptance

Sort by affected users and verify the selected stack remains tied to the group.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sentry`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Sort by users** and check for **Most users first**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare impact**. Look for **Widest reach**.
3. Use **Close impact** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sentry) · [Profile](../../../profiles/infrastructure/sentry.md) · [All UX specs](../../README.md#infrastructure)

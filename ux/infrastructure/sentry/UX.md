# Sentry · Prioritize recurring errors

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L411)

**给参与者的任务**　如果先处理影响人数最多的问题，你会选哪个？当前堆栈是否属于它？

## 重复异常分诊 · User decision

An incident lead needs to distinguish the noisiest exception from the one affecting the most people.

**体验目标**　紫色背景突出当前异常组，事件数和影响人数分列，排序保留堆栈归属。

## Journey · 操作路径

**试走路径**　比较影响范围，按用户重排，再按事件恢复，分别找出两个第一名。

`Compare impact` → `Sort by users` → `Sort by events`

After **Sort by users** look for `42 users` · After **Sort by events** look for `420 events`.

## Transfer and evaluation · 迁移与验证

When triaging support reports deduplicate accounts. Count cases where a frequent issue is mistaken for the widest outage.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Let the highlighted issue own its stack trace. When a group splits, require an event choice before attributing the trace to either group.

堆栈跟随问题组，分组拆分后先确认事件归属。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sentry`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sort by users** and check for **Most users first**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare impact**. Look for **Widest reach**.
3. Use **Close impact** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sentry) · [Profile](../../../profiles/infrastructure/sentry.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

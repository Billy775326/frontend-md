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

Ask for the issue with the widest reach and the event currently open. If sorting alone makes people attribute the Login stack to Upload, the selection cue needs revision. 请分别指出影响人数最多的问题与当前事件。若用户在排序后把 Login 的堆栈误认为属于 Upload，需要调整选中提示。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Let the highlighted issue own its stack trace. When a group splits, require an event choice before attributing the trace to either group. See [issue and event states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/sentry/DESIGN.md).

堆栈跟随问题组，分组拆分后先确认事件归属。

## Design preservation · 视觉保护

Midnight violet and sharp lime create a strong focal contrast.

Use emphasis for the active error group. Keep affected users and event counts in separate columns with a sample stack below.

**Trade-off** — Ranking by raw event count alone can bury broad impact.

## Track a selected issue

Compare frequency against reach on separate scales. Keep the active stack tied to Login even if Upload moves to the first row.

Keep count units in column headers. On a refresh that removes a group, mark the pinned trace as historical. Keyboard sorting must leave the same issue selected.

**交互取舍**　分别标出高频故障和受影响人数最多的故障，改排序时保留登录异常堆栈。

## Ranking and attribution · 排序与归属

1. Rank by events or distinct users within the sample day. Count repeat events but deduplicate users per group. Scale each column to its own visible maximum.
2. Keep selection by issue ID across sorts. Leave focus on the sort button. Show both leaders on demand. Escape closes comparison without changing the ranking.
3. If a refresh removes Login, label its open stack historical. Keep every live row unselected until the issue returns or a different row is chosen.
4. Splitting the selected Upload issue removes the aggregate trace. Require an event choice between E12 and E28. One user occurs in both groups, so 27 and 16 represent 42 distinct people together.
5. Merging the groups keeps a previously selected child stack historical. Recompute both leaders from the visible issues. All changes affect sample snapshots only.

### 中文操作规则

1. 按样本当天的事件次数或去重用户数排序。重复事件计次，同组用户去重。条形分别按各列可见最大值计算。
2. 排序时按问题编号保持选择，焦点留在排序按钮。按需展示两项首位。Escape 收起比较并保留排序。
3. 刷新移除 Login 时，将已打开的堆栈标为历史。在恢复该问题或选择其他行之前，当前列表不选中任何行。
4. 拆分已选 Upload 时移除汇总堆栈，要求选择 E12 或 E28。两组有一位用户重合，27 人与 16 人合计去重后为 42 人。
5. 合并后，原先选中的子组堆栈标为历史。两项首位按可见问题重新计算。所有操作仅影响模拟快照。

[Example · 示例实现](../../../examples/gallery/sentry.js) · [Browser checks · 浏览器验证](../../../tests/sentry.mjs)

## Acceptance

Sort by affected users and verify the selected stack remains tied to the group.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sentry`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sort by users** and check for **Most users first**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare impact**. Look for **Widest reach**.
3. Use **Close impact** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sentry) · [Profile](../../../profiles/infrastructure/sentry.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

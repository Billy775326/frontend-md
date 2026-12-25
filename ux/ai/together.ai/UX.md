# Together AI · Estimate inference capacity

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L413) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L494)

**给参与者的任务**　负责人问增加并发后每小时能多处理多少请求。请说明你使用的基准和单位。

## 推理资源估算 · User decision

A capacity planner wants to compare two concurrency levels without confusing minute and hour rates.

**体验目标**　深色区介绍能力，浅色区并排显示负载假设和估算值，保留基线与单位。

## Journey · 操作路径

**试走路径**　加倍并发，切为小时吞吐量，再重置场景并观察基线。

`Double concurrency` → `Use hourly rates` → `Reset scenario`

After **Use hourly rates** look for `9,600` · After **Reset scenario** look for `4,800`.

## Transfer and evaluation · 迁移与验证

For warehouse staffing expose shift length. Reject a comparison if a participant attributes a unit change to an increase in capacity.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep units beside both estimates in the light calculation area. A change of billing unit requires a new baseline before displaying savings.

同单位保留估算基线，改计费单位后重新建立基线。

## Design preservation · 视觉保护

Dark introductory bands with a multicolor accent alternate with lighter detail surfaces.

Move workload assumptions and estimated throughput into the same light panel. Label units and preserve a baseline for comparison.

**Trade-off** — A prominent headline estimate without its assumptions can be mistaken for measured performance.

## Separate estimate from observation

Show the assumptions behind capacity alongside comparable time units. Recompute both estimates on every concurrency change.

Always show units, worker count and the assumed rate. If a rate is missing, suspend both projections. On phones put the baseline first, followed by the scenario in the same unit. Changing concurrency must never modify the baseline.

**交互取舍**　切换分钟与小时口径，基线和方案一起换算。调整并发时只改变方案。

## Acceptance

Double concurrency and compare estimates. Both versions retain their assumptions, units and estimated status.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#together.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Double concurrency** and check for **16 workers**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use hourly rates**. Look for **4,800 requests / h**.
3. Use **Use minute rates** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-together-ai) · [Profile](../../../profiles/ai/together.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

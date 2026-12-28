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

Ask which plan handles 135 requests per minute and how much capacity remains. If a participant reports the gain over baseline as spare capacity, revise the comparison. For variable prompt lengths or queue spikes require a measured workload model before using the result to provision workers.

请参与者说明哪种方案能处理每分钟 135 个请求，还剩多少余量。若把相对基线的增量当作余量，应重做对比方式。遇到长短提示混合或突发流量，需要实测负载再决定资源配置。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep units beside both estimates in the light calculation area. Choose one unit for the entire comparison. Offer the smallest whole worker count that meets this workload. A variable service rate calls for a measured range.

同一单位比较基线和方案。允许按当前流量试算最小整数进程数。单进程速率不稳定时改用实测区间。 [Planner states · 控件视觉状态](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/together.ai/DESIGN.md)

## Design preservation · 视觉保护

Dark introductory bands with a multicolor accent alternate with lighter detail surfaces.

Move workload assumptions and estimated throughput into the same light panel. Label units and preserve a baseline for comparison.

**Trade-off** — A prominent headline estimate without its assumptions can be mistaken for measured performance.

## Separate estimate from observation

Show the assumptions behind capacity alongside comparable time units. Recompute both estimates on every concurrency change.

Always show units, worker count and the assumed rate. If a rate is missing, suspend both projections. On phones put the baseline first, followed by the scenario in the same unit. Changing concurrency must never modify the baseline.

**交互取舍**　切换分钟与小时口径，基线和方案一起换算。调整并发时只改变方案。

## Capacity decisions · 估算规则

1. Start with eight workers and ten requests per worker per minute. Both views accept a new per-minute assumption for both estimates. The sample demand stays fixed at 135 requests per minute. A worker count is an assumption about concurrency. Linear scaling omits startup and network costs.
2. Double the eight-worker baseline to 16. **Reset scenario** changes only the proposed worker count. **Restore 10** changes only the shared rate. Keep the current assumption during reference visits and version changes. Return focus to the invoking control when closing the brief.
3. In the enhanced view, convert demand, both estimates and both differences together. Keep the editable assumption in minutes. At 16 workers, the hourly gain over baseline is 4,800 and spare capacity is 1,500. The first compares with eight workers, the second with demand.
4. **Match demand** rounds 135 divided by the per-minute rate up to the next whole worker when needed. At the default rate 14 workers leave five requests per minute spare. Keep the chosen worker count fixed on subsequent rate edits until the user explicitly matches again.
5. Accept whole numbers from 1 to 9999 without leading zeros. Preserve other input, announce the error beside it and withdraw both projections and disable dependent actions. Correcting the rate restores the same scenario. No changes provision real workers.

1. 基线固定为 8 个进程。两版都可修改共用的单进程分钟速率，默认值为 10。需求固定为每分钟 135 个请求。示例按进程数线性估算并发能力，忽略启动与网络耗时。
2. 翻倍以 8 个进程为基准。重置方案只恢复进程数，恢复默认速率只修改共同假设。查看说明和切换版本保留输入，关闭说明后焦点回到入口。
3. 体验版同步换算需求、两组吞吐量和两项差额，速率输入始终以分钟为单位。16 个进程每小时比基线多处理 4,800 个请求，扣除需求后还可处理 1,500 个。
4. 按需求匹配时，将 135 除以单进程分钟速率并向上取整。默认速率下 14 个进程每分钟剩余 5 个请求的处理能力。再次改速率时不自动更换进程数。
5. 只接受 1 至 9999 的整数，不能带前导零。无效时保留输入，播报错误，撤下估算，禁用依赖结果的操作。纠正后恢复同一方案。示例不分配真实资源。

## Acceptance

Double concurrency and compare estimates. Both versions retain their assumptions, units and estimated status.

Check the 16-worker hourly comparison, then match demand. Expect 8,400 per hour with 300 spare. Clear the rate, visit Workload and return. Both projections stay paused until corrected. Enter 15 and match again for exactly nine workers. See [browser checks](../../../tests/together.mjs).

先对比 16 个进程的小时吞吐量，再按需匹配，预期每小时 8,400 个请求、余量 300。清空速率，打开说明后返回，两组估算仍暂停。填入 15 并重新匹配，9 个进程恰好满足需求。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#together.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Double concurrency** and check for **16 workers**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use hourly rates**. Look for **4,800 requests / h**.
3. Use **Use minute rates** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-together-ai) · [Profile](../../../profiles/ai/together.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

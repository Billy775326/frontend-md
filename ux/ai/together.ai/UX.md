# Together AI · Estimate inference capacity

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L413) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L494)

**推理资源估算**　深色区介绍能力，浅色区并排显示负载假设和估算值，保留基线与单位。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#together.ai`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Double concurrency** and check for **16 workers**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use hourly rates**. Look for **4,800 requests / h**.
3. Use **Use minute rates** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-together-ai) · [Profile](../../../profiles/ai/together.ai.md) · [All UX specs](../../README.md#ai)

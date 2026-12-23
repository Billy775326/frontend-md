# Together AI · Estimate inference capacity

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md)

**推理资源估算** — 深色区介绍能力，浅色区并排显示负载假设和估算值，保留基线与单位。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Estimate has no workload context · 吞吐量缺少负载假设

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Together AI · Estimate has no workload context](../../docs/gallery/together.ai-before.png) | ![Together AI · Double concurrency](../../docs/gallery/together.ai-ui.png) | ![Together AI · 16 workers](../../docs/gallery/together.ai-ux.png) |

**Try · 试一试**　`Double concurrency` → `16 workers`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-together-ai)

<!-- gallery:end -->

## Visual evidence

Dark introductory bands with a multicolor accent alternate with lighter detail surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L413) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L494)

## Proposed interaction

Move workload assumptions and estimated throughput into the same light panel. Label units and preserve a baseline for comparison.

## Trade-off

A prominent headline estimate without its assumptions can be mistaken for measured performance.

## Acceptance case

Double concurrency and compare estimates. Both versions retain their assumptions, units and estimated status.

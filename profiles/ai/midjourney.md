# Midjourney · Compare image variations

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md)

**生成图变体评选** — 浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — The candidate replaces the reference · 切换候选后参考图消失

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Midjourney · The candidate replaces the reference](../../docs/gallery/midjourney-before.png) | ![Midjourney · Candidate B](../../docs/gallery/midjourney-ui.png) | ![Midjourney · Seed 78](../../docs/gallery/midjourney-ux.png) |

**Try · 试一试**　`Candidate B` → `Seed 78`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-midjourney)

<!-- gallery:end -->

## Visual evidence

The indigo ASCII landing treatment gives way to a light workspace that leaves room for image color.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L453) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L511)

## Proposed interaction

Use the quiet workspace for a contact sheet. Pin one reference and synchronize zoom between it and the candidate.

## Trade-off

Carrying the dark splash artwork into the comparison area would bias contrast judgments.

## Acceptance case

Zoom and change the candidate. Verify the same crop, reference and seed labels remain identifiable.

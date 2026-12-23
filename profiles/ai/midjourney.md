# Midjourney · Compare image variations

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md)

**生成图变体评选** — 浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L93) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L128)

[Task UX.md · 专属规范](../../ux/ai/midjourney/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L199)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Midjourney · DESIGN.md](../../docs/gallery/midjourney-design.png)](../../docs/gallery/midjourney-design.png) | [![Midjourney · DESIGN.md + UX.md](../../docs/gallery/midjourney-design-ux.png)](../../docs/gallery/midjourney-design-ux.png) |

**UX.md**　`Zoom pair` → `Both crops · 170%`　·　Undo / 返回　`Fit pair`

Lock both crops to the same magnification so the horizon remains comparable as candidates change. Keep each seed with its image. 同步放大参考图和候选图，再切换候选图，保持取景和倍率一致，种子跟图走。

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

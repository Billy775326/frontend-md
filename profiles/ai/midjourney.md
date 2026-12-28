# Midjourney · Compare image variations

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md)

**生成图变体评选** — 浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/midjourney/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-midjourney) · [Run locally · 离线试用](../../examples/gallery/README.md)

An art director must judge a horizon against the same reference crop while switching between two candidates.

**Same action · 同一步操作**　`Candidate B` → `Seed 78`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Midjourney · DESIGN.md](../../docs/gallery/midjourney-design.png)](../../docs/gallery/midjourney-design.png) | [![Midjourney · DESIGN.md + UX.md](../../docs/gallery/midjourney-design-ux.png)](../../docs/gallery/midjourney-design-ux.png) |

Lock both crops to the same magnification so the horizon remains comparable as candidates change. Keep each seed with its image. 同步放大参考图和候选图，再切换候选图，保持取景和倍率一致，种子跟图走。

### Try it · 试一试

**给参与者的任务**　对比候选图的地平线位置。请说明你如何保证换图时参考画面和观察比例一致。

**试走路径**　放大成对画面，换到候选 B，再缩回全图，核对参考图与两侧种子。

`Zoom pair` → `Candidate B` → `Fit pair`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Zoom pair` → `Both crops · 170%`　·　Undo / 返回　`Fit pair`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L93) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/midjourney.js#L33) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L160) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L84)

</details>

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

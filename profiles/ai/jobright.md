# Jobright · Triage job matches

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md)

**职位匹配初筛** — 薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L77) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L96)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Jobright · DESIGN.md](../../docs/gallery/jobright-design.png)](../../docs/gallery/jobright-design.png) | [![Jobright · DESIGN.md + UX.md](../../docs/gallery/jobright-design-ux.png)](../../docs/gallery/jobright-design-ux.png) |

Keep the current configuration visible while comparing specifications. Return without reselecting options. 比较规格时保留当前配置，返回时无需重新选择。

**Try · 试一试**　`Dismiss` → `1 job hidden`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-jobright)

<!-- gallery:end -->

## Visual evidence

Mint bands create clear groups while condensed display type gives titles prominence over supporting criteria.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md?plain=1#L342) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md?plain=1#L405)

## Proposed interaction

Group jobs by review state and show a short reason for each match. Place Save alongside the job and offer recovery after dismissal.

## Trade-off

A score-only ranking hides a missing requirement behind a confident number.

## Acceptance case

Dismiss one filtered job, undo and confirm its reason and prior position return.

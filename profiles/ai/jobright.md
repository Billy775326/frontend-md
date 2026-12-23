# Jobright · Triage job matches

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md)

**职位匹配初筛** — 薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Scores hide the reason · 只有分数看不出匹配原因

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Jobright · Scores hide the reason](../../docs/gallery/jobright-before.png) | ![Jobright · Dismiss](../../docs/gallery/jobright-ui.png) | ![Jobright · 1 job hidden](../../docs/gallery/jobright-ux.png) |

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

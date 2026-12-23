# Jobright · Triage job matches

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md)

**职位匹配初筛** — 薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L77) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L96)

[Task UX.md · 专属规范](../../ux/ai/jobright/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L156)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Jobright · DESIGN.md](../../docs/gallery/jobright-design.png)](../../docs/gallery/jobright-design.png) | [![Jobright · DESIGN.md + UX.md](../../docs/gallery/jobright-design-ux.png)](../../docs/gallery/jobright-design-ux.png) |

**UX.md**　`Check portfolio fit` → `Accessible forms`　·　Undo / 返回　`Hide criteria`

Show which portfolio evidence supports each recommendation. Hiding a role must remove its explanation and undo must restore the original rank. 按职位展开匹配证据，忽略后同步移除该条依据，撤销时按原排序恢复。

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

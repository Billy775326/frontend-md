# Jobright · Triage job matches

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md)

**职位匹配初筛** — 薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/jobright/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-jobright) · [Run locally · 离线试用](../../examples/gallery/README.md)

A candidate screening hybrid roles wants to reconsider a dismissal after checking evidence from a portfolio.

**Same action · 同一步操作**　`Dismiss` → `1 job hidden`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Jobright · DESIGN.md](../../docs/gallery/jobright-design.png)](../../docs/gallery/jobright-design.png) | [![Jobright · DESIGN.md + UX.md](../../docs/gallery/jobright-design-ux.png)](../../docs/gallery/jobright-design-ux.png) |

Show which portfolio evidence supports each recommendation. Hiding a role must remove its explanation and undo must restore the original rank. 按职位展开匹配证据，忽略后同步移除该条依据，撤销时按原排序恢复。

### Try it · 试一试

**给参与者的任务**　有个混合办公的职位想再考虑一下。找回它并指出作品集中哪项经验能证明匹配。

**试走路径**　检查无障碍作品匹配项，忽略职位，再撤销并确认匹配依据仍在。

`Check portfolio fit` → `Dismiss` → `Undo dismissal`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check portfolio fit` → `Accessible forms`　·　Undo / 返回　`Hide criteria`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L77) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L65) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L117) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L66)

</details>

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

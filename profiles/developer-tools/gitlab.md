# GitLab · Locate a failed pipeline stage

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md)

**流水线失败定位** — 方形阶段块串联依赖，失败项旁预览重试范围，避免误跑整个流水线。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L229) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L50)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![GitLab · DESIGN.md](../../docs/gallery/gitlab-design.png)](../../docs/gallery/gitlab-design.png) | [![GitLab · DESIGN.md + UX.md](../../docs/gallery/gitlab-design-ux.png)](../../docs/gallery/gitlab-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Preview retry` → `3 jobs in scope`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-gitlab)

<!-- gallery:end -->

## Visual evidence

Square graphite sections and mono labels give stage names and identifiers distinct weight.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md?plain=1#L563) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md?plain=1#L622)

## Proposed interaction

Connect stages in order. Open the first failed job beside its dependencies and identify the retry scope.

## Trade-off

A single pipeline retry obscures which successful stages would repeat.

## Acceptance case

Select a failed job with two dependents. Preview exactly which jobs a retry includes.

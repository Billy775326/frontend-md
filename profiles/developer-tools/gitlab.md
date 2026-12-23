# GitLab · Locate a failed pipeline stage

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md)

**流水线失败定位** — 方形阶段块串联依赖，失败项旁预览重试范围，避免误跑整个流水线。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L229) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L50)

[UX.md · 体验设计与取舍](../../ux/developer-tools/gitlab/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L75)

A release engineer wants to retry one broken test without rerunning a successful build.

**给参与者的任务**　表单测试失败后，哪几项工作会重跑，哪项可以复用？先确认范围再取消。

**试走路径**　跟踪阻塞依赖，预览重跑范围，再取消并核对失败状态。

Both images follow **Preview retry**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L46)　`Trace blockers` → `Preview retry` → `Cancel retry`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![GitLab · DESIGN.md](../../docs/gallery/gitlab-design.png)](../../docs/gallery/gitlab-design.png) | [![GitLab · DESIGN.md + UX.md](../../docs/gallery/gitlab-design-ux.png)](../../docs/gallery/gitlab-design-ux.png) |

**UX.md**　`Trace blockers` → `Tests → Docs`　·　Undo / 返回　`Hide dependencies`

Trace the two blocked jobs back to Tests before retry. Explicitly exclude the successful build from the proposed run. 沿流水线查看阻塞依赖，重试预览列出下游任务并明确已成功的构建不重跑。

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

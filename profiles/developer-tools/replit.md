# Replit · Start a runnable workspace

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md)

**在线工作区创建** — 橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/replit/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-replit) · [Run locally · 离线试用](../../examples/gallery/README.md)

A student needs to retry a busy port without creating a second development workspace.

**Same action · 同一步操作**　`Retry first run` → `Running on port 3000`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Replit · DESIGN.md](../../docs/gallery/replit-design.png)](../../docs/gallery/replit-design.png) | [![Replit · DESIGN.md + UX.md](../../docs/gallery/replit-design-ux.png)](../../docs/gallery/replit-design-ux.png) |

Keep the workspace identity next to a first-run log. On retry append the recovered port so a failed launch cannot look like a lost workspace. 按工作区查看首次运行记录，重试后追加新端口，区分环境就绪和应用启动。

### Try it · 试一试

**给参与者的任务**　首次运行遇到端口占用。重新跑通后，请指出当前端口以及原来的工作区是否还在。

**试走路径**　重试首次启动，检查两次端口记录，重现失败后核对环境编号。

`Retry first run` → `Show launch history` → `Replay failure`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show launch history` → `Attempt 1`　·　Undo / 返回　`Hide history`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L269) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L113) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L147) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L100)

</details>

<!-- gallery:end -->

## Visual evidence

An illuminated prompt and orange actions stand out on cream, with peach tiles for starting points.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L606) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L674)

## Proposed interaction

Let a template seed an editable project brief. Show setup progress separately from the first successful run.

## Trade-off

Using the same completion badge for provisioning and execution hides runtime failures.

## Acceptance case

Fail the initial run after setup and verify that retry reuses the workspace.

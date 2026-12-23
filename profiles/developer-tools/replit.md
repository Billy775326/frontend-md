# Replit · Start a runnable workspace

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md)

**在线工作区创建** — 橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L269) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L113)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Replit · DESIGN.md](../../docs/gallery/replit-design.png)](../../docs/gallery/replit-design.png) | [![Replit · DESIGN.md + UX.md](../../docs/gallery/replit-design-ux.png)](../../docs/gallery/replit-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Retry first run` → `Running on port 3000`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-replit)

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

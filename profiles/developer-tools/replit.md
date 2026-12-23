# Replit · Start a runnable workspace

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md)

**在线工作区创建** — 橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Workspace and run share one status · 工作区就绪掩盖运行失败

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Replit · Workspace and run share one status](../../docs/gallery/replit-before.png) | ![Replit · Retry first run](../../docs/gallery/replit-ui.png) | ![Replit · Running on port 3000](../../docs/gallery/replit-ux.png) |

**Try · 试一试**　`Retry first run` → `Running on port 3000`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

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

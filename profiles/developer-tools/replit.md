# Replit · Start a runnable workspace

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md)

**在线工作区创建** — 橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。

## Visual evidence

An illuminated prompt and orange actions stand out on cream, with peach tiles for starting points.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L606) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L674)

## Proposed interaction

Let a template seed an editable project brief. Show setup progress separately from the first successful run.

## Trade-off

Using the same completion badge for provisioning and execution hides runtime failures.

## Acceptance case

Fail the initial run after setup and verify that retry reuses the workspace.

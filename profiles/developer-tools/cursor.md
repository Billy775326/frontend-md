# Cursor · Review a suggested patch

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md)

**代码补丁审查** — 暖白背景弱化未改行，按差异块采纳或拒绝，避免整文件替换。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L205) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L11)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Cursor · DESIGN.md](../../docs/gallery/cursor-design.png)](../../docs/gallery/cursor-design.png) | [![Cursor · DESIGN.md + UX.md](../../docs/gallery/cursor-design-ux.png)](../../docs/gallery/cursor-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Accept first change` → `1 remaining`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-cursor)

<!-- gallery:end -->

## Visual evidence

Warm cream and soft near-black type leave contrast available for code changes.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md?plain=1#L415)

## Proposed interaction

Keep unchanged lines quiet. Let the reviewer accept a hunk in place and inspect the remaining diff.

## Trade-off

A single full-file replacement hides unrelated edits.

## Acceptance case

Reject one of two hunks and verify that only the accepted lines change.

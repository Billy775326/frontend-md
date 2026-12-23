# Cursor · Review a suggested patch

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md)

**代码补丁审查** — 暖白背景弱化未改行，按差异块采纳或拒绝，避免整文件替换。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — All edits share one decision · 两处修改只能一起采纳

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Cursor · All edits share one decision](../../docs/gallery/cursor-before.png) | ![Cursor · Accept first change](../../docs/gallery/cursor-ui.png) | ![Cursor · 1 remaining](../../docs/gallery/cursor-ux.png) |

**Try · 试一试**　`Accept first change` → `1 remaining`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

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

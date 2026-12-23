# Miro · Facilitate a board vote

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md)

**白板投票主持** — 亮黄会话栏显示余票，投票绑定白板对象，移动后票数不变。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Voting list loses board positions · 投票列表缺少白板位置

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Miro · Voting list loses board positions](../../docs/gallery/miro-before.png) | ![Miro · Move idea B](../../docs/gallery/miro-ui.png) | ![Miro · now in slot 1](../../docs/gallery/miro-ux.png) |

**Try · 试一试**　`Move idea B` → `now in slot 1`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-creative)

<!-- gallery:end -->

## Visual evidence

Canary yellow stands out naturally from the open white workspace.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L535) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L591)

## Proposed interaction

Pin a session strip with time and remaining votes. Put vote controls on eligible objects with keyboard alternatives.

## Trade-off

A detached ballot of object names loses spatial meaning.

## Acceptance case

Move an object during voting. Its tally follows it and remaining votes stay accurate.

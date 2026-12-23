# monday.com · Update work status inline

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md)

**工作状态快速更新** — 多色状态格直接切换并显示文字，保存失败只还原对应行。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — A routine update opens a full form · 高频状态更新需要打开整张表单

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![monday.com · A routine update opens a full form](../../docs/gallery/monday-before.png) | ![monday.com · Mark ready](../../docs/gallery/monday-ui.png) | ![monday.com · Preview · Ready](../../docs/gallery/monday-ux.png) |

**Try · 试一试**　`Mark ready` → `Preview · Ready`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

<!-- gallery:end -->

## Visual evidence

Multiple status colors coexist with a distinct indigo action accent.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L455) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L530)

## Proposed interaction

Put a labeled status picker directly in the status cell. Announce the result and restore the old value on rejection.

## Trade-off

A full editor for each routine change slows sequential updates.

## Acceptance case

Change two rows and reject the second. Only its previous status returns.

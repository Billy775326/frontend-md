# monday.com · Update work status inline

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md)

**工作状态快速更新** — 多色状态格直接切换并显示文字，保存失败只还原对应行。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L557) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L118)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![monday.com · DESIGN.md](../../docs/gallery/monday-design.png)](../../docs/gallery/monday-design.png) | [![monday.com · DESIGN.md + UX.md](../../docs/gallery/monday-design-ux.png)](../../docs/gallery/monday-design-ux.png) |

Filter rows while keeping Release notes nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Release notes。无匹配时可清除条件，恢复原列表。

**Try · 试一试**　`Mark ready` → `Preview · Ready`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-monday)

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

# MongoDB · Explore nested documents

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md)

**嵌套文档浏览** — 浅色树形区显示字段类型，复制嵌套路径保留数组下标。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L405) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L107)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![MongoDB · DESIGN.md](../../docs/gallery/mongodb-design.png)](../../docs/gallery/mongodb-design.png) | [![MongoDB · DESIGN.md + UX.md](../../docs/gallery/mongodb-design-ux.png)](../../docs/gallery/mongodb-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Expand item 1` → `items[1].city`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-mongodb)

<!-- gallery:end -->

## Visual evidence

Deep teal and green accents give way to white documentation surfaces for dense text.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L495) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L545)

## Proposed interaction

Show a collapsible field tree with type labels and a copyable path at the current node.

## Trade-off

Flattening arrays into columns loses nesting and index context.

## Acceptance case

Open the second array element and copy a child path. Its index survives.

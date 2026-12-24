# MongoDB · Explore nested documents

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md)

**嵌套文档浏览** — 浅色树形区显示字段类型，复制嵌套路径保留数组下标。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/mongodb/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-mongodb) · [Run locally · 离线试用](../../examples/gallery/README.md)

A developer needs to identify the second shipping item without accidentally addressing the first object.

**Same action · 同一步操作**　`Expand item 1` → `items[1].city`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![MongoDB · DESIGN.md](../../docs/gallery/mongodb-design.png)](../../docs/gallery/mongodb-design.png) | [![MongoDB · DESIGN.md + UX.md](../../docs/gallery/mongodb-design-ux.png)](../../docs/gallery/mongodb-design-ux.png) |

Switch the field path between dot syntax and JSON Pointer. Preserve the selected array position when descending into city. 在点路径与 JSON Pointer 间切换，展开数组对象后保留下标与字段名。

### Try it · 试一试

**给参与者的任务**　取第二个订单项目中的城市。换一种路径写法后怎样证明仍指向同一个值？

**试走路径**　展开第二项，切为 JSON Pointer，收起再展开，核对数组下标和城市。

`Expand item 1` → `Use JSON Pointer` → `Use dot path` → `Collapse` → `Expand item 1`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Use JSON Pointer` → `/items/1`　·　Undo / 返回　`Use dot path`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L405) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L107) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L134) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L75)

</details>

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

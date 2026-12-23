# MongoDB · Explore nested documents

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md)

**嵌套文档浏览** — 浅色树形区显示字段类型，复制嵌套路径保留数组下标。

## Visual evidence

Deep teal and green accents give way to white documentation surfaces for dense text.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L495) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L545)

## Proposed interaction

Show a collapsible field tree with type labels and a copyable path at the current node.

## Trade-off

Flattening arrays into columns loses nesting and index context.

## Acceptance case

Open the second array element and copy a child path. Its index survives.

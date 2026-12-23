# MongoDB · Explore nested documents

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L495) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L545)

**嵌套文档浏览**　浅色树形区显示字段类型，复制嵌套路径保留数组下标。

## Design fit

Deep teal and green accents give way to white documentation surfaces for dense text.

Show a collapsible field tree with type labels and a copyable path at the current node.

**Trade-off** — Flattening arrays into columns loses nesting and index context.

## Address nested values

Switch the field path between dot syntax and JSON Pointer. Preserve the selected array position when descending into city.

Use field name, type and array index in the expanded path. When an element disappears, return to the nearest existing parent and clear the stale copy target.

**交互取舍**　在点路径与 JSON Pointer 间切换，展开数组对象后保留下标与字段名。

## Acceptance

Open the second array element and copy a child path. Its index survives.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mongodb`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Expand item 1** and check for **items[1].city**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use JSON Pointer**. Look for **/items/1**.
3. Use **Use dot path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mongodb) · [Profile](../../../profiles/infrastructure/mongodb.md) · [All UX specs](../../README.md#infrastructure)

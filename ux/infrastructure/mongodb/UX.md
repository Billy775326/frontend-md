# MongoDB · Explore nested documents

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L495) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md?plain=1#L545)

**给参与者的任务**　取第二个订单项目中的城市。换一种路径写法后怎样证明仍指向同一个值？

## 嵌套文档浏览 · User decision

A developer needs to identify the second shipping item without accidentally addressing the first object.

**体验目标**　浅色树形区显示字段类型，复制嵌套路径保留数组下标。

## Journey · 操作路径

**试走路径**　展开第二项，切为 JSON Pointer，收起再展开，核对数组下标和城市。

`Expand item 1` → `Use JSON Pointer` → `Use dot path` → `Collapse` → `Expand item 1`

After **Use JSON Pointer** look for `items/1/city` · After **Expand item 1** look for `Oslo`.

## Transfer and evaluation · 迁移与验证

For a form binding show index origin explicitly. Test whether a participant selects Oslo after a format switch.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Place copy on the selected tree node with its array index. For a query across all elements, offer a distinct wildcard path.

节点复制保留下标，全数组查询另给通配路径。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mongodb`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Expand item 1** and check for **items[1].city**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use JSON Pointer**. Look for **/items/1**.
3. Use **Use dot path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mongodb) · [Profile](../../../profiles/infrastructure/mongodb.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

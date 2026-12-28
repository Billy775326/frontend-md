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

Ask which city the copied path identifies after switching orders. Both second items have index 1, yet Oslo belongs to order_190 and Paris to order_191. Check that the reader verifies the document as well as the index. 切换订单后询问复制路径所指向的城市。两份订单第二项的下标都是 1，但奥斯陆属于 order_190，巴黎属于 order_191。观察是否同时核对文档编号和数组下标。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Place copy on the selected tree node with its array index. For a query across all elements, offer a distinct wildcard path. See [tree and path states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/mongodb/DESIGN.md).

节点复制保留下标，全数组查询另给通配路径。

## Design preservation · 视觉保护

Deep teal and green accents give way to white documentation surfaces for dense text.

Show a collapsible field tree with type labels and a copyable path at the current node.

**Trade-off** — Flattening arrays into columns loses nesting and index context.

## Address nested values

Switch the field path between dot syntax and JSON Pointer. Preserve the selected array position when descending into city.

Use field name, type and array index in the expanded path. When an element disappears, return to the nearest existing parent and clear the stale copy target.

**交互取舍**　在点路径与 JSON Pointer 间切换，展开数组对象后保留下标与字段名。

## Keep the array position · 保留数组位置

1. Both editions inspect fictional orders. Expand an item to select its city. Right opens the object or enters the selected field. Left or Escape within the branch collapses it and restores focus to the object. A collapsed object cannot copy a hidden field.
2. In the enhanced view keep item position and zero-based index together. The second city in order_190 is Oslo. Switching between items[1].city and /items/1/city keeps that value and its String type.
3. Escape the field name zone/id~local as zone~1id~0local in JSON Pointer. The dot view quotes this key in brackets. Copy only the selected field path. These are display addresses for one document. A database query needs its own syntax.
4. Load latest sample removes the second item. If it was selected, fall back to items and disable copy. Keep the first item selected when it survives. Restoring the original array does not reselect a disappeared field. Changing orders starts at the array.
5. A pending clipboard write cannot activate a missing field or label a new selection as copied. If the browser refuses access, select the current path for manual copying.

### 中文操作规则

1. 两版均使用虚构订单。展开项目默认选择城市。右方向键展开对象或进入所选字段，分支内按左方向键或 Esc 收起并聚焦对象。收起后不能复制隐藏的字段。
2. 增强版同时显示顺序和从零开始的下标。order_190 的第二项城市为 Oslo，在 items[1].city 和 /items/1/city 间切换时保留该值和字符串类型。
3. 在 JSON Pointer 中，字段 zone/id~local 转义为 zone~1id~0local。点路径视图对此键使用带引号的方括号。只复制所选字段路径。这些是单份文档中的显示路径，实际数据库查询须使用相应语法。
4. 加载最新样本会移除第二项。若原先选中第二项，退回 items 数组并禁用复制。仍存在的第一项可保持选择。恢复原始数组不会自动重选已消失的字段。切换订单时从数组重新开始。
5. 先前复制请求返回时不能启用缺失字段，也不能把新选择标为已复制。浏览器拒绝复制时选中当前路径，允许手动复制。

[Example · 示例实现](../../../examples/gallery/mongodb.js) · [Browser checks · 浏览器验证](../../../tests/mongodb.mjs)

## Acceptance

Open the second array element and copy a child path. Its index survives.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mongodb`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Expand item 1** and check for **items[1].city**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use JSON Pointer**. Look for **/items/1**.
3. Use **Use dot path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mongodb) · [Profile](../../../profiles/infrastructure/mongodb.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

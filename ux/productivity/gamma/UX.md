# Gamma · Reorder presentation sections

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L568) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L631)

**演示内容编排**　渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。

## Design fit

A progression of sky gradients and rounded headings reinforces a sequence of sections.

Provide an outline next to the slide preview. Move a section together with its child slides using keyboard controls.

**Trade-off** — Thumbnail-only dragging makes section boundaries hard to preserve.

## Move the whole section

Show the selected page’s outline address outside the gradient preview. Recompute the parent section number after a move and keep the page order.

Support Move up and Move down without dragging. Set focus on the moved heading and announce its new index. A failed reorder must restore the section and children together.

**交互取舍**　在预览上方标明选中页路径，章节移动后只更新父级编号，子页次序保持。

## Acceptance

Move a three-slide section and verify its internal order and selected slide remain intact.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gamma`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Move section up** and check for **02 · Market**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Locate Timeline**. Look for **02 / Launch / 02**.
3. Use **Hide location** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gamma) · [Profile](../../../profiles/productivity/gamma.md) · [All UX specs](../../README.md#productivity)

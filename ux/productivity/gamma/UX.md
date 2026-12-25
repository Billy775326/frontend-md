# Gamma · Reorder presentation sections

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L568) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L631)

**给参与者的任务**　把发布章节提前，同时让时间线仍在该章第二页。恢复原顺序后它在哪里？

## 演示内容编排 · User decision

A presenter moving a section needs its Timeline slide to remain second inside that section.

**体验目标**　渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。

## Journey · 操作路径

**试走路径**　先定位时间线，再上移整章并还原，观察章序改变而页序不变。

`Locate Timeline` → `Move section up` → `Move section down`

After **Move section up** look for `01 / Launch / 02` · After **Move section down** look for `02 / Launch / 02`.

## Transfer and evaluation · 迁移与验证

For course modules preserve lesson order when moving units. Ask where the learner will find Timeline after the move.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Put keyboard move controls on the gradient chapter in the outline. Detaching a child slide must be a separate operation from moving its parent.

大纲内整章移动，拆出子页需独立操作。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gamma`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Move section up** and check for **02 · Market**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Locate Timeline**. Look for **02 / Launch / 02**.
3. Use **Hide location** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gamma) · [Profile](../../../profiles/productivity/gamma.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

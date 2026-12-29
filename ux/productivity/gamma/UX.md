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

For a course editor, move a lesson group and ask the author to recover the second lesson. Compare mistaken page moves and time to find that lesson. If authors need to transfer individual pages more often, test a separate destination picker.

在课程编辑场景中移动整组课程，请作者找回第二节。比较误移动单页的次数和找回耗时。若跨组移动单节更常见，另测独立的目标章节选择器。

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Put keyboard move controls on the gradient chapter in the outline. Detaching a child slide must be a separate operation from moving its parent. See [slide and outline states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/gamma/DESIGN.md).

大纲内整章移动，拆出子页需独立操作。

## Design preservation · 视觉保护

A progression of sky gradients and rounded headings reinforces a sequence of sections.

Provide an outline next to the slide preview. Move a section together with its child slides using keyboard controls.

**Trade-off** — Thumbnail-only dragging makes section boundaries hard to preserve.

## Move the whole section

Show the selected page’s outline address outside the gradient preview. Recompute the parent section number after a move and keep the page order.

Support Move up and Move down without dragging. Set focus on the moved heading and announce its new index. A failed reorder must restore the section and children together.

**交互取舍**　在预览上方标明选中页路径，章节移动后只更新父级编号，子页次序保持。

## Section order and slide identity · 章节顺序与页身份

1. Keep one chapter order and a selected chapter and page. A chapter heading selects its first slide. Choosing the active heading focuses its selected child. Previous and Next follow the current deck order across chapter boundaries.
2. Move all three children together. Disable movement beyond either end. Return focus to the heading and announce the new position. Timeline moves from slide 5 to slide 2 when Launch opens the deck. Its chapter position stays 2.
3. In the UX edition, Locate Timeline jumps directly to that page. Moving a chapter also reveals the current address. Escape hides the address without changing selection. Undo restores the order and selected page from before the last successful move, even after paging elsewhere.
4. Apply a move only if the simulated save succeeds. On failure keep all pages in place and focus Retry. Selecting another chapter or page discards the failed request so a retry cannot move the wrong section.

### 中文操作规则

1. 维护一份章节顺序，独立记录选中章与子页。选择其他章时显示首页，再选当前章时聚焦选中子页。前后翻页遵循当前演示顺序，可跨章。
2. 每次整章移动三页，到达首尾后禁用对应方向。焦点回到章标题并播报新位置。将发布章移到开头，Timeline 从整稿第 5 页变为第 2 页，章内仍是第 2 页。
3. 体验版可直接定位 Timeline。移动章节也会展开当前路径。按 Escape 隐藏路径并保留选择。即便已翻到别处，撤销仍恢复上次成功移动前的章序和选中页。
4. 模拟保存成功才应用移动。失败时所有页面留在原位，焦点落在重试。切换章节或页面后放弃失败请求，避免重试误移其他章。

[Example · 示例实现](../../../examples/gallery/gamma.js) · [Browser checks · 浏览器验证](../../../tests/gamma.mjs)

## Acceptance

Move a three-slide section and verify its internal order and selected slide remain intact.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gamma`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Move section up** and check for **02 · Market**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Locate Timeline**. Look for **02 / Launch / 02**.
3. Use **Hide location** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gamma) · [Profile](../../../profiles/productivity/gamma.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

# Tailwind CSS · Inspect a responsive utility

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md?plain=1#L611) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md?plain=1#L681)

**给参与者的任务**　组件从手机宽度拉到平板宽度后为什么多出两列？离切换点还有多远？

## 响应式样式调试 · User decision

A layout author wants to predict exactly when one column becomes three.

**体验目标**　网格对照等宽类名，拖动宽度时同步标出断点和生效规则。

## Journey · 操作路径

**试走路径**　查看小屏离断点还有多远，转到宽屏，核对类名和断点差再缩回。

`Measure breakpoint` → `Wide · 840 px` → `Small · 360 px`

After **Wide · 840 px** look for `72 px above` · After **Small · 360 px** look for `408 px below`.

## Transfer and evaluation · 迁移与验证

Ask a reviewer on a phone to predict the number of columns at 767, 768 and 769 px. Then inspect grid-cols-1 at 768 px. If they identify the inspected class as the winner, separate the inspection cue from the active fill more clearly. 请参与者在手机上预测 767、768 和 769 像素的列数，再于 768 像素查看 grid-cols-1。若将查看中的类误认为生效类，应加强检查标记和生效底色的区别。

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Pair drag with a numeric width near the monospace rule list. At a breakpoint, distinguish the active rule from other matching classes. See [playground states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/tailwindcss/DESIGN.md).

拖动和数值输入并存，边界处标明实际生效规则。

## Design preservation · 视觉保护

Faint drafting lines and monospaced utility names link layout geometry to code.

Let users select a class and resize the specimen. Highlight the active breakpoint and corresponding rule together.

**Trade-off** — Static swatches cannot show when a class takes effect.

## Match the measured breakpoint

Show a breakpoint ruler with the active utility. Moving the specimen across md must change both the rule and column count.

Use actual preview width to choose the active rule. Provide preset widths and keyboard resizing. Show the width alongside the active class when the canvas must scale down.

**交互取舍**　在网格上方标出断点和当前宽度，跨过 md 时核对生效类名和列数。

## Inspect the usage report · 检查用量报表

1. Both editions use the same three local metrics and a 16 px grid gap. The example defines md at 768 CSS pixels in an isolated viewport. A local media query implements the illustrated utilities. Read the column count from the browser’s computed grid.
2. Change between 360 and 840 px. In the enhanced edition drag the slider, use arrow keys for a single pixel or enter a whole number from 320 to 1024. Invalid text keeps the last valid viewport. Escape restores the field.
3. Measure breakpoint exposes the distance and stops one pixel below, at and one pixel above md. At 767 px each metric has its own row. At 768 and 769 px they share a row. The report height follows its contents in either direction.
4. Inspect either class in the code window. Keep the inspected declaration open across resizes while the active class follows the rendered grid. Reselect a class to collapse it. Escape closes the declaration before the ruler.
5. When space is limited, scale the preview after layout. Actual size lets the reader scroll inside the preview. Fit preview resets the local scroll offset. Retain the chosen width and class when the reader returns from Style rules.

### 中文操作规则

1. 两版使用相同的三项本地示例数据，网格间距为 16 像素。示例在独立视口内将 md 设为 768 CSS 像素，通过本地媒体查询实现展示的类，从浏览器计算出的网格读取列数。
2. 切换 360 和 840 像素预设。增强版支持拖动、方向键逐像素微调和输入 320 至 1024 的整数。无效文本保留最近有效的预览宽度，按 Esc 恢复输入框。
3. 展开测量后显示距离，以及断点前一像素、断点和后一像素三个入口。767 像素时每项独占一行，768 与 769 像素时三项同行。双向切换时预览高度跟随内容。
4. 点击类名查看声明。改变宽度时保留查看对象，生效类随真实布局变化。再次选择同一类可收起，Esc 先关闭声明再收起标尺。
5. 空间不足时先完成布局再缩放。按原尺寸查看时仅在预览区滚动，恢复适应宽度后回到起点。从规则说明返回保留宽度和查看对象。

[Playground implementation · 示例实现](../../../examples/gallery/tailwindcss.js) · [Browser checks · 浏览器验证](../../../tests/tailwindcss.mjs)

## Acceptance

Cross one breakpoint in both directions and verify the active rule tracks the rendered property.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#tailwindcss`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Wide · 840 px** and check for **Three columns**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Measure breakpoint**. Look for **408 px below md**.
3. Use **Hide measurements** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-tailwindcss) · [Profile](../../../profiles/developer-tools/tailwindcss.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

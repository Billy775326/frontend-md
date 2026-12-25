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

For container queries substitute component width for viewport width. Ask which rule wins at exactly 768 px.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Pair drag with a numeric width near the monospace rule list. At a breakpoint, distinguish the active rule from other matching classes.

拖动和数值输入并存，边界处标明实际生效规则。

## Design preservation · 视觉保护

Faint drafting lines and monospaced utility names link layout geometry to code.

Let users select a class and resize the specimen. Highlight the active breakpoint and corresponding rule together.

**Trade-off** — Static swatches cannot show when a class takes effect.

## Match the measured breakpoint

Show a breakpoint ruler with the active utility. Moving the specimen across md must change both the rule and column count.

Use actual preview width to choose the active rule. Provide preset widths and keyboard resizing. Show the width alongside the active class when the canvas must scale down.

**交互取舍**　在网格上方标出断点和当前宽度，跨过 md 时核对生效类名和列数。

## Acceptance

Cross one breakpoint in both directions and verify the active rule tracks the rendered property.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#tailwindcss`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Wide · 840 px** and check for **Three columns**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Measure breakpoint**. Look for **408 px below md**.
3. Use **Hide measurements** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-tailwindcss) · [Profile](../../../profiles/developer-tools/tailwindcss.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

# Tailwind CSS · Inspect a responsive utility

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md)

**响应式样式调试** — 网格对照等宽类名，拖动宽度时同步标出断点和生效规则。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L309) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L183)

[UX.md · 体验设计与取舍](../../ux/developer-tools/tailwindcss/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L230)

A layout author wants to predict exactly when one column becomes three.

**给参与者的任务**　组件从手机宽度拉到平板宽度后为什么多出两列？离切换点还有多远？

**试走路径**　查看小屏离断点还有多远，转到宽屏，核对类名和断点差再缩回。

Both images follow **Wide · 840 px**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L150)　`Measure breakpoint` → `Wide · 840 px` → `Small · 360 px`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Tailwind CSS · DESIGN.md](../../docs/gallery/tailwindcss-design.png)](../../docs/gallery/tailwindcss-design.png) | [![Tailwind CSS · DESIGN.md + UX.md](../../docs/gallery/tailwindcss-design-ux.png)](../../docs/gallery/tailwindcss-design-ux.png) |

**UX.md**　`Measure breakpoint` → `408 px below md`　·　Undo / 返回　`Hide measurements`

Show a breakpoint ruler with the active utility. Moving the specimen across md must change both the rule and column count. 在网格上方标出断点和当前宽度，跨过 md 时核对生效类名和列数。

**Try · 试一试**　`Wide · 840 px` → `Three columns`

[UX.md · 12. Responsive layouts](../../UX.md#12-responsive-layouts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-tailwindcss)

<!-- gallery:end -->

## Visual evidence

Faint drafting lines and monospaced utility names link layout geometry to code.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md?plain=1#L611) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md?plain=1#L681)

## Proposed interaction

Let users select a class and resize the specimen. Highlight the active breakpoint and corresponding rule together.

## Trade-off

Static swatches cannot show when a class takes effect.

## Acceptance case

Cross one breakpoint in both directions and verify the active rule tracks the rendered property.

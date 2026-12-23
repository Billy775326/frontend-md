# Sketch · Compare symbol overrides

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md)

**组件覆盖值比较** — 灰底等比例并排展示母版与实例，单独重置文案时保留间距与图标。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L661) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L92)

[UX.md · 体验设计与取舍](../../ux/creative/sketch/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L86)

A component designer needs to reset copy while preserving an intentional icon override.

**给参与者的任务**　让标签跟随母版，但保留自己的图标。改动间距后，哪些覆盖项仍然有效？

**试走路径**　恢复标签，再单独重置间距，恢复间距后确认图标与标签。

Both images follow **Reset label**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L73)　`Reset label` → `Reset padding` → `Restore padding` → `Restore label override`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Sketch · DESIGN.md](../../docs/gallery/sketch-design.png)](../../docs/gallery/sketch-design.png) | [![Sketch · DESIGN.md + UX.md](../../docs/gallery/sketch-design-ux.png)](../../docs/gallery/sketch-design-ux.png) |

**UX.md**　`Reset padding` → `2 overrides`　·　Undo / 返回　`Restore padding`

Offer independent resets for text and spacing with a live override count. The instance icon must survive either order of reset. 文字与间距可以分别还原，联动剩余覆盖数，两项都还原后仍保留星形图标。

**Try · 试一试**　`Reset label` → `Label restored`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-sketch)

<!-- gallery:end -->

## Visual evidence

Soft gray fields frame type samples, with black pill actions separated from serif headings.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md?plain=1#L598) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md?plain=1#L666)

## Proposed interaction

Pair the master and instance at equal scale. Reset individual overrides beside their values.

## Trade-off

A global reset risks replacing intentional customization.

## Acceptance case

Reset only the label and verify custom spacing and icon remain.

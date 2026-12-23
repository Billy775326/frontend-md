# Sketch · Compare symbol overrides

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md)

**组件覆盖值比较** — 灰底等比例并排展示母版与实例，单独重置文案时保留间距与图标。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L661) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L92)

[Task UX.md · 专属规范](../../ux/creative/sketch/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L86)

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

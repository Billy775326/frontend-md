# Sketch · Compare symbol overrides

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md)

**组件覆盖值比较** — 灰底等比例并排展示母版与实例，单独重置文案时保留间距与图标。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Reset affects all overrides · 重置文案也会清掉其他覆盖值

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Sketch · Reset affects all overrides](../../docs/gallery/sketch-before.png) | ![Sketch · Reset label](../../docs/gallery/sketch-ui.png) | ![Sketch · Label restored](../../docs/gallery/sketch-ux.png) |

**Try · 试一试**　`Reset label` → `Label restored`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-creative)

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

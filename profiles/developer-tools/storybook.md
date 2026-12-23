# Storybook · Inspect component states

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md)

**组件状态审阅** — 浅色目录与独立画布并排，分享链接保留组件变体和视口。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Thumbnails lose state and width · 缩略图缺少具体变体和宽度

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Storybook · Thumbnails lose state and width](../../docs/gallery/storybook-before.png) | ![Storybook · Error variant](../../docs/gallery/storybook-ui.png) | ![Storybook · Retry upload](../../docs/gallery/storybook-ux.png) |

**Try · 试一试**　`Error variant` → `Retry upload`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

<!-- gallery:end -->

## Visual evidence

The dark introduction gives way to a bright catalog with thin separators and documentation navigation.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L533) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L591)

## Proposed interaction

Keep the story tree beside an isolated canvas. Encode the selected variant and viewport in its shareable link.

## Trade-off

A gallery of static thumbnails cannot expose focus and error transitions.

## Acceptance case

Open a copied link in a fresh window and verify the same variant, width and interactive state.

# Vite · Identify a slow build step

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md)

**构建耗时分析** — 暗色分格按统一刻度展示耗时，键盘选中分段后核对插件与明细。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Total hides the slow stage · 总时长无法说明慢在哪一步

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Vite · Total hides the slow stage](../../docs/gallery/vite-before.png) | ![Vite · Inspect transform](../../docs/gallery/vite-ui.png) | ![Vite · plugin: styles](../../docs/gallery/vite-ux.png) |

**Try · 试一试**　`Inspect transform` → `plugin: styles`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

<!-- gallery:end -->

## Visual evidence

Violet emphasis and hairline cells divide a dark canvas into measurable sections.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L477) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L536)

## Proposed interaction

Align timings on a shared scale. Select a segment for the plugin and elapsed time, with a textual breakdown below.

## Trade-off

A single animated total conceals where time was spent.

## Acceptance case

Select the slowest segment by keyboard and verify its plugin and duration match the breakdown.

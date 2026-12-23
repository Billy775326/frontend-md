# Vite · Identify a slow build step

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md)

**构建耗时分析** — 暗色分格按统一刻度展示耗时，键盘选中分段后核对插件与明细。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L325) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L209)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Vite · DESIGN.md](../../docs/gallery/vite-design.png)](../../docs/gallery/vite-design.png) | [![Vite · DESIGN.md + UX.md](../../docs/gallery/vite-design-ux.png)](../../docs/gallery/vite-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Inspect transform` → `plugin: styles`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-vite)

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

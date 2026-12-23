# Apple · Compare product configurations

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md)

**产品配置选择** — 交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — The gallery hides configuration · 大图遮蔽已选配置

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Apple · The gallery hides configuration](../../docs/gallery/apple-before.png) | ![Apple · 512 GB](../../docs/gallery/apple-ui.png) | ![Apple · 512 GB selected](../../docs/gallery/apple-ux.png) |

**Try · 试一试**　`512 GB` → `512 GB selected`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-apple)

<!-- gallery:end -->

## Visual evidence

Alternating light and dark photographic panels frame a product with a small floating bar.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md?plain=1#L373) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md?plain=1#L428)

## Proposed interaction

Keep the current configuration in a concise bar. Align only changed specifications when comparing two variants.

## Trade-off

Full-screen images for every option force repeated scrolling to verify choices.

## Acceptance case

Change storage and return to the gallery. The bar retains the selected capacity and matching summary.

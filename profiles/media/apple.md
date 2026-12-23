# Apple · Compare product configurations

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md)

**产品配置选择** — 交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L853) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L26)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Apple · DESIGN.md](../../docs/gallery/apple-design.png)](../../docs/gallery/apple-design.png) | [![Apple · DESIGN.md + UX.md](../../docs/gallery/apple-design-ux.png)](../../docs/gallery/apple-design-ux.png) |

Enlarge an image, then press Esc. Check that the current options and focus survive the preview. 点开商品图，按 Esc 关闭，核对当前选项和焦点是否保留。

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

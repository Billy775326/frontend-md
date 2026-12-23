# Apple · Compare product configurations

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md)

**产品配置选择** — 交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L853) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/apple.js#L1)

[Task UX.md · 专属规范](../../ux/media/apple/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/apple.js#L1)

Choose 512 GB, inspect the finish, open the review and return to the gallery. Verify the storage and finish together. 选择 512 GB，查看银色外观，进入配置复核后返回展台。确认容量、外观仍是原选择。

Both images follow **512 GB**. 两版截图对应同一步操作。

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Apple · DESIGN.md](../../docs/gallery/apple-design.png)](../../docs/gallery/apple-design.png) | [![Apple · DESIGN.md + UX.md](../../docs/gallery/apple-design-ux.png)](../../docs/gallery/apple-design-ux.png) |

**UX.md**　`Compare storage` → `Twice the space`　·　Undo / 返回　`Close storage comparison`

Compare storage without repeating shared finishes and screen specifications. Keep the chosen capacity next to its relative size. 仅对比存储容量，屏幕和银色外观合并为共同项，选择变化时更新高亮。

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

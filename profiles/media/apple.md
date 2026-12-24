# Apple · Compare product configurations

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md)

**产品配置选择** — 交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/apple/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-apple) · [Run locally · 离线试用](../../examples/gallery/README.md)

Choose 512 GB, inspect the finish, open the review and return to the gallery. Verify the storage and finish together.

**Same action · 同一步操作**　`512 GB` → `512 GB selected`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Apple · DESIGN.md](../../docs/gallery/apple-design.png)](../../docs/gallery/apple-design.png) | [![Apple · DESIGN.md + UX.md](../../docs/gallery/apple-design-ux.png)](../../docs/gallery/apple-design-ux.png) |

Compare storage without repeating shared finishes and screen specifications. Keep the chosen capacity next to its relative size. 仅对比存储容量，屏幕和银色外观合并为共同项，选择变化时更新高亮。

### Try it · 试一试

**给参与者的任务**　选一台容量为基础款两倍的设备，检查背面再复核。回到展台后选项还在吗？发生了购买吗？

**试走路径**　选 512 GB，查看两档的差异，切到背面后复核配置。返回时验证机身角度、银色和容量都保留。

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare storage` → `Twice the space`　·　Undo / 返回　`Close storage comparison`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L853) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/apple.js#L1)

</details>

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

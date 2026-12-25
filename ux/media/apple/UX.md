# Apple · Compare product configurations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md?plain=1#L373) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md?plain=1#L428)

**给参与者的任务**　选一台容量为基础款两倍的设备，检查背面再复核。回到展台后选项还在吗？发生了购买吗？

**产品配置选择**　交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。

## Shopper and purpose · 配置决策

A shopper considers two storage tiers of the same silver display. They want to inspect the enclosure, compare available capacity and return from a review confident about the choice. We assume the main risk is forgetting which option is active as attention moves between imagery and specifications.

**体验目标**　看外观、比容量、复核选择是同一段体验。切换角度和返回展台不会改变选择，复核也不会创建订单。

## Explore without losing the configuration

The gallery owns the camera angle. The configuration owns the storage value and fixed finish. The review reads those values without writing to them. The product remains the largest object in both versions.

1. Start at 256 GB. Switch to 512 GB. Both pages name the selected capacity. The UX version also keeps the selection with the product name in a compact bar.
2. Compare storage. Emphasize the twofold capacity difference and list the shared display and finish once. Closing the comparison must leave the selected tier intact.
3. Inspect the silver finish and open Review configuration. Read back the size and finish before any irreversible action.
4. Return to gallery or press Escape. Restore the viewing angle and selection. At narrow widths let the summary wrap without obscuring the choices.

For a catalog with live availability, distinguish a failed lookup from a sold-out tier. Retain the requested option with an explanation, ask before substitution and check the price again before ordering. The illustration is fictional and there is no inventory lookup or checkout in this prototype.

**试走路径**　选 512 GB，查看两档的差异，切到背面后复核配置。返回时验证机身角度、银色和容量都保留。

## Transfer and evaluation · 迁移与验证

Apply the same separation to a vehicle configurator by keeping viewpoint independent of paint and trim. If selecting a trim invalidates another option, show the affected choices before asking for confirmation. Dense procurement catalogs may need a comparison table.

Ask someone to pick twice the base storage, inspect the rear enclosure and return from review. Ask them to recall their choices before scrolling. Observe repeated trips to the selector, wrong-capacity reviews and whether they thought an order had been placed.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep view controls with the product image and capacity in the configuration group. A review can reopen either choice without committing a purchase.

视角归属产品图，容量归属配置，复核不触发下单。

## Design preservation · 视觉保护

Alternating light and dark photographic panels frame a product with a small floating bar.

Keep the current configuration in a concise bar. Align only changed specifications when comparing two variants.

**Trade-off** — Full-screen images for every option force repeated scrolling to verify choices.

## Compare just the differences

Compare storage without repeating shared finishes and screen specifications. Keep the chosen capacity next to its relative size.

Keep shared specifications together and pin the current configuration on a phone. If a capacity becomes unavailable retain the finish and ask for a new capacity.

**交互取舍**　仅对比存储容量，屏幕和银色外观合并为共同项，选择变化时更新高亮。

## Access and trust · 可访问性与信任

Use the keyboard to change capacity, review and return. The selected control should expose its pressed state. Check whether the review is understood as a reversible readback before any order.

## Acceptance

Change storage and return to the gallery. The bar retains the selected capacity and matching summary.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#apple`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **512 GB** and check for **512 GB selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare storage**. Look for **Twice the space**.
3. Use **Close storage comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-apple) · [Profile](../../../profiles/media/apple.md) · [All UX specs](../../README.md#media)

[Browser checks](../../../tests/journeys.mjs) · [How to evaluate](../../../FRONTEND.md) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

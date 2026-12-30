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

The local pickup check uses fictional responses, prices and file sizes. It never reserves inventory or submits an order. In a connected store, recheck availability and price before checkout.

**试走路径**　选 512 GB，查看两档的差异，切到背面后复核配置。返回时验证机身角度、银色和容量都保留。

## Transfer and evaluation · 迁移与验证

Apply the same separation to a vehicle configurator by keeping viewpoint independent of paint and trim. If selecting a trim invalidates another option, show the affected choices before asking for confirmation. Dense procurement catalogs may need a comparison table.

Ask someone to pick twice the base storage, inspect the rear enclosure and return from review. Ask them to recall their choices before scrolling. Observe repeated trips to the selector, wrong-capacity reviews and whether they thought an order had been placed.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep view controls with the product image and capacity in the configuration group. A review can reopen either choice without committing a purchase. See [capacity, comparison and review states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/apple/DESIGN.md).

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

## Fit and pickup · 容量与取货

1. Show the sample price for each tier. The enhanced edition starts with a 320 GB video library. Add a fixed 32 GB allowance exactly once. Show 96 GB short for 256 GB and 160 GB free for 512 GB. This allowance is a sample assumption.
2. Try 180 GB of photos and 560 GB of archives. Calculate both tiers from the same library. State when neither fits. Changing a library never changes the selected capacity. Closing the comparison preserves the sample and device angle.
3. In review, check pickup for the selected tier. The first simulated lookup fails. Keep stock unknown and offer retry. Retry reports 256 GB available or 512 GB unavailable at Riverside. Focus the response. Never substitute a smaller device, even when it is in stock.
4. Keep the comparison, sample, angle and lookup result when returning from review. A different capacity invalidates the old stock check. Configuration review and stock checks have no purchase side effects.

### 中文操作规则

1. 两档分别显示示例价。体验版默认使用 320 GB 视频库，只加一次 32 GB 的系统预留。256 GB 档差 96 GB，512 GB 档剩 160 GB。预留量为示例假设。
2. 可切换为 180 GB 照片或 560 GB 归档。两档共用同一组文件，两档均不足时明确提示。切换样本不改容量，收起比较保留样本和设备视角。
3. 在复核页查询当前容量的取货情况。首次模拟查询失败，显示库存未知并提供重试。重试后 Riverside 门店的 256 GB 档可取，512 GB 档缺货。结果接收焦点。小容量有货也不自动替换。
4. 从复核页返回保留对比展开状态、样本、视角与查询结果。更换容量后旧库存结果失效。复核和查询均不下单或预订。

[Example · 示例实现](../../../examples/gallery/journeys/apple.js) · [Browser checks · 浏览器验证](../../../tests/apple.mjs)

## Acceptance

Change storage and return to the gallery. The bar retains the selected capacity and matching summary.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#apple`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **512 GB** and check for **512 GB selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare storage**. Look for **Twice the space**.
3. Use **Close storage comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-apple) · [Profile](../../../profiles/media/apple.md) · [All UX specs](../../README.md#media)

[Browser checks](../../../tests/journeys.mjs) · [How to evaluate](../../../FRONTEND.md) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

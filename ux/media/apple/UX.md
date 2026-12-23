# Apple · Compare product configurations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md?plain=1#L373) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md?plain=1#L428)

**产品配置选择**　交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。

## Design fit

Alternating light and dark photographic panels frame a product with a small floating bar.

Keep the current configuration in a concise bar. Align only changed specifications when comparing two variants.

**Trade-off** — Full-screen images for every option force repeated scrolling to verify choices.

## Compare just the differences

Compare storage without repeating shared finishes and screen specifications. Keep the chosen capacity next to its relative size.

Keep shared specifications together and pin the current configuration on a phone. If a capacity becomes unavailable retain the finish and ask for a new capacity.

**交互取舍**　仅对比存储容量，屏幕和银色外观合并为共同项，选择变化时更新高亮。

## Acceptance

Change storage and return to the gallery. The bar retains the selected capacity and matching summary.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#apple`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **512 GB** and check for **512 GB selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare storage**. Look for **Twice the space**.
3. Use **Close storage comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-apple) · [Profile](../../../profiles/media/apple.md) · [All UX specs](../../README.md#media)

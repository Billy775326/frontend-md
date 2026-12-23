# Nike · Find an available shoe size

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md?plain=1#L402)

**鞋款尺码筛选**　中性商品区联动尺码和配色，组合缺货时阻止误加购。

## Design fit

Oversized campaign photography gives way to a neutral retail grid and filter rail.

Show size availability beside each selected color. Keep the size guide within reach of the selector.

**Trade-off** — A product-wide stock badge hides unavailable combinations.

## Guard size and color

Let shoppers pin their size before exploring colors. Show the exact in-stock combination and a direct way back from the unavailable finish.

Recheck availability for the exact size and finish. When stock disappears keep the original size and expose compatible colors without auto-selecting them. Close image zoom back to the trigger.

**交互取舍**　先锁定尺码，再对比两种配色的库存。选到缺货组合时可直接回到同尺码有货款。

## Acceptance

Select a size and change to a color without it. Explain the conflict before adding to the bag.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nike`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Sunset** and check for **Size 42 unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Find EU 42 colors**. Look for **Slate · Available**.
3. Use **Hide stock by color** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nike) · [Profile](../../../profiles/commerce/nike.md) · [All UX specs](../../README.md#commerce)

# Nike · Find an available shoe size

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md?plain=1#L402)

**给参与者的任务**　保留 42 码的前提下换一个颜色。哪种组合有货？是否需要换尺码？

## 鞋款尺码筛选 · User decision

A runner committed to EU 42 wants a color change without silently changing shoe size.

**体验目标**　中性商品区联动尺码和配色，组合缺货时阻止误加购。

## Journey · 操作路径

**试走路径**　查 42 码库存，换到日落色，找到有货配色并切回。

`Find EU 42 colors` → `Sunset` → `Slate`

After **Sunset** look for `Size 42 unavailable` · After **Slate** look for `Slate · Available`.

## Transfer and evaluation · 迁移与验证

For apparel hold the chosen fit across colors. Verify that nobody interprets an unavailable combination as an unavailable size.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Bind add-to-bag to the size and color pair under the product image. If stock changes on submit, retain the combination for correction.

按尺码配色组合加购，提交时缺货保留原组合。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nike`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sunset** and check for **Size 42 unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Find EU 42 colors**. Look for **Slate · Available**.
3. Use **Hide stock by color** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nike) · [Profile](../../../profiles/commerce/nike.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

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

Ask a runner to keep EU 42 while trying Sunset, then identify exactly which pair could enter the bag. If they change size unnecessarily or infer that all colors are gone, revise the same-size alternative. 请参与者保持 42 码试选日落色，再说出能加购的具体组合。若误换尺码或认为所有配色都缺货，应调整同尺码替代入口。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Bind add-to-bag to the size and color pair under the product image. If stock changes on submit, retain the combination for correction. See [shoe, size, stock and bag states](https://github.com/Billy775326/frontend-md/blob/main/ux/commerce/nike/DESIGN.md).

按尺码配色组合加购，提交时缺货保留原组合。

## Design preservation · 视觉保护

Oversized campaign photography gives way to a neutral retail grid and filter rail.

Show size availability beside each selected color. Keep the size guide within reach of the selector.

**Trade-off** — A product-wide stock badge hides unavailable combinations.

## Guard size and color

Let shoppers pin their size before exploring colors. Show the exact in-stock combination and a direct way back from the unavailable finish.

Recheck availability for the exact size and finish. When stock disappears keep the original size and expose compatible colors without auto-selecting them. Close image zoom back to the trigger.

**交互取舍**　先锁定尺码，再对比两种配色的库存。选到缺货组合时可直接回到同尺码有货款。

## When a finish sells out · 配色售罄时

1. Start with Slate in EU 42. A color change keeps the size even if unavailable. A size change keeps the color. Selecting a measurement in the size guide applies that size and focuses its button. Closing the guide without a choice preserves the pair.
2. In the UX version list both colors for the chosen size. Offer an explicit same-size switch only when the other color is available. EU 45 has neither color. Explain this state and keep the size selected.
3. Use the active finish for the main photo, thumbnails and detail preview. Toe and heel inspections change the crop only. Escape dismisses the dialog before collapsing an open comparison. Restore focus to the image.
4. Review the exact finish, EU size and price before adding. Cancel drops the draft sellout simulation. Check inventory again on confirmation. A lost pair remains selected and unavailable, with an unchanged bag and an explanation. Other combinations retain their stock.
5. Keep one local bag entry per combination. Disable duplicate additions and let the shopper remove individual pairs. The subtotal reflects the remaining entries. All photos, measurements, prices and inventory are illustrative. There is no checkout.

### 中文操作规则

1. 初始为石板色 42 码。换色保留尺码，缺货时也不改码。换码保留配色。通过尺码表选择长度后应用对应尺码并回焦尺码按钮，直接关闭则保留原组合。
2. 体验版按所选尺码列出两色库存。只有另一色有货时才提供明确的同码换色操作。45 码两色均缺货，说明情况并保留所选尺码。
3. 主图、缩略图选中态和大图预览对应当前配色。查看鞋头或鞋跟只改变取景。Escape 优先关闭弹窗并回焦图片，再按一次才收起已展开的对比。
4. 加购前核对配色、欧码与价格。取消会丢弃售罄模拟草稿。确认时复查库存，若已售罄则保留缺货组合并解释原因，购物袋和其他组合库存不变。
5. 本地购物袋每种组合保留一项，阻止重复添加，支持逐项移除并更新小计。照片、长度、价格和库存均为示例，不涉及结算。

[Example · 示例实现](../../../examples/gallery/nike.js) · [Browser checks · 浏览器验证](../../../tests/nike.mjs)

## Acceptance

Select a size and change to a color without it. Explain the conflict before adding to the bag.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nike`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sunset** and check for **Size 42 unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Find EU 42 colors**. Look for **Slate · Available**.
3. Use **Hide stock by color** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nike) · [Profile](../../../profiles/commerce/nike.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

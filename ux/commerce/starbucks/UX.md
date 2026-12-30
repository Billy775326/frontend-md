# Starbucks · Customize a pickup order

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md?plain=1#L395) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md?plain=1#L130)

**给参与者的任务**　到另一家门店取同一杯饮料。哪些要求还能沿用，哪项要重新向顾客确认？

## 自取饮品定制 · User decision

A commuter changing pickup stores wants to retain the drink details while identifying the unavailable ingredient.

**体验目标**　暖白分组定制饮品，绿色摘要保留门店与规格，切店只提示失效选项。

## Journey · 操作路径

**试走路径**　打开饮品摘要，更换到车站门店，核对规格与冰量，返回原店。

`Review drink` → `Central station` → `West end`

After **Central station** look for `Oat drink unavailable` · After **West end** look for `West end · Grande`.

## Transfer and evaluation · 迁移与验证

Ask the customer to move a Venti with extra ice to Central station, compare milk prices, then keep oat. If they believe a preview changed their milk or need to rebuild the drink, revisit the confirmation and return actions. 请顾客把加冰超大杯改到车站店取，比较奶类价格后保留燕麦奶。若误认为预览已经换奶，或需要重配整杯，应调整确认和回原店的操作。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep pickup and milk choices together. Check only the affected ingredient when the store changes. If the store cannot prepare the drink at all, offer another store before collecting more preferences. See [cup, comparison and ticket states](https://github.com/Billy775326/frontend-md/blob/main/ux/commerce/starbucks/DESIGN.md).

门店与奶类相邻，切店只复核失效配料。若整杯都无法供应，先让顾客换店。

## Design preservation · 视觉保护

Warm cream sections and a strong green identity give customization groups a consistent frame.

Keep size, substitutions and selected store in a running order summary. Explain unavailable options after store changes.

**Trade-off** — A linear wizard hides the combined impact of several customizations.

## Change only unavailable choices

Summarize the drink separately from store availability. If the milk becomes unavailable, interrupt review while preserving the compatible choices.

When a pickup location changes, revalidate ingredients and keep compatible customizations. Ask before substituting milk and update the review total before order confirmation.

**交互取舍**　切店后复核饮品，保留杯型和冰量，缺货时明确需要重新选奶或门店。

## Changing stores with a dietary preference · 换店时保留配料偏好

1. Start with Grande, light ice and oat at West end. Keep cup, ice and milk independent of the pickup store. Switching to Central station blocks oat, leaves the other choices intact and suspends the total and bag action.
2. Both editions allow a different milk or a return to West end. In the enhanced edition identify the retained choices beside the unavailable milk. Keep oat at West end restores that store and focuses its button. Keep the review open if it was already open.
3. Compare milk opens a dialog with the original total and the full price of each replacement for the selected size. Start with no selection. Cancel or Escape discards the tentative choice and returns focus to Compare milk. Never infer consent from a price comparison.
4. Use substitute applies the selected milk, focuses it and opens the itemized ticket. A Venti costs $6.15 with oat, $5.95 with soy and $5.45 with whole milk. Switching back keeps an explicitly confirmed replacement. Edit drink closes the expanded ticket.
5. Add to bag records one local drink and locks its options. Remove from bag restores editing with the same recipe. Reset clears the example. Prices, pickup times and availability are fictional. The demo sends no order.

### 中文操作规则

1. 初始为 West end 的大杯少冰燕麦拿铁。杯型、冰量和奶类独立于门店。切到 Central station 后燕麦奶缺货，保留其他选择，总价待定，暂时无法加入购物袋。
2. 两版均可换奶或回原店。体验版在缺货处列出保留项。选择保留燕麦奶后直接回到 West end，焦点返回该门店。若小票已展开，保持展开。
3. 比较弹窗列出原价及当前杯型换奶后的整杯价格，默认不选任何一项。取消或按 Escape 丢弃暂选并聚焦比较入口。浏览价格不代表同意替换。
4. 明确确认后才替换奶类，焦点移至已选项并展开明细。超大杯燕麦奶、豆奶和全脂奶示例价分别为 6.15、5.95 和 5.45 美元。已确认的替换在切回原店时保留。编辑饮品收起明细。
5. 加袋后锁定一杯饮品，移出后按原配方继续编辑。重置清除示例。门店供应、取餐时间与价格均为虚构，不会发出真实订单。

[Example · 示例实现](../../../examples/gallery/starbucks.js) · [Browser checks · 浏览器验证](../../../tests/starbucks.mjs)

## Acceptance

Change store after customization. Keep available choices and identify just the unavailable ones.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#starbucks`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Central station** and check for **Oat drink unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review drink**. Look for **West end · Grande**.
3. Use **Edit drink** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-starbucks) · [Profile](../../../profiles/commerce/starbucks.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

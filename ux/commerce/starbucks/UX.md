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

For food ordering never substitute a dietary choice silently. Ask which ingredient needs attention and what survived the move.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Make the green summary own the store switch. On a store change, recheck unavailable modifiers before asking for a full drink review.

从摘要换店，仅重新核对失效配料。

## Design preservation · 视觉保护

Warm cream sections and a strong green identity give customization groups a consistent frame.

Keep size, substitutions and selected store in a running order summary. Explain unavailable options after store changes.

**Trade-off** — A linear wizard hides the combined impact of several customizations.

## Change only unavailable choices

Summarize the drink separately from store availability. If the milk becomes unavailable, interrupt review while preserving the compatible choices.

When a pickup location changes, revalidate ingredients and keep compatible customizations. Ask before substituting milk and update the review total before order confirmation.

**交互取舍**　切店后复核饮品，保留杯型和冰量，缺货时明确需要重新选奶或门店。

## Acceptance

Change store after customization. Keep available choices and identify just the unavailable ones.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#starbucks`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Central station** and check for **Oat drink unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review drink**. Look for **West end · Grande**.
3. Use **Edit drink** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-starbucks) · [Profile](../../../profiles/commerce/starbucks.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

# Starbucks · Customize a pickup order

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md?plain=1#L395) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md?plain=1#L130)

**自取饮品定制**　暖白分组定制饮品，绿色摘要保留门店与规格，切店只提示失效选项。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#starbucks`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Central station** and check for **Oat drink unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review drink**. Look for **West end · Grande**.
3. Use **Edit drink** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-starbucks) · [Profile](../../../profiles/commerce/starbucks.md) · [All UX specs](../../README.md#commerce)

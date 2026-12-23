# Mastercard · Find a card benefit

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md?plain=1#L230) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md?plain=1#L90)

**卡片权益查询**　暖色分区突出权益，地区与卡种联动，适用条件和期限就近展示。

## Design fit

Warm stone and orange accents give long editorial descriptions clear entry points.

Let readers narrow benefits by region and card type. Keep eligibility and expiry beside the benefit name.

**Trade-off** — A photo carousel hides exclusions on a separate screen.

## Recheck eligibility

Compare regional restrictions against one fixed card. Show expiry with the eligible region and exclusion with the other region.

Reevaluate both region and card tier before displaying a benefit. If eligibility lookup fails mark it unknown, preserve the choice and offer retry. Keep dates beside conditions.

**交互取舍**　固定卡种对照两地权益，将有效期和排除条件分别绑定到地区。

## Acceptance

Change region and verify an unavailable benefit is explained before opening details.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mastercard`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Region B** and check for **Unavailable in Region B**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare regions**. Look for **B · Excluded**.
3. Use **Hide regions** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mastercard) · [Profile](../../../profiles/finance/mastercard.md) · [All UX specs](../../README.md#finance)

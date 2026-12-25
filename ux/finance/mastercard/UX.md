# Mastercard · Find a card benefit

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md?plain=1#L230) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md?plain=1#L90)

**给参与者的任务**　旅客换地区后还能使用休息室吗？这能说明整张卡都失效了吗？

## 卡片权益查询 · User decision

A traveler wants to check whether the same sample benefit applies in a different region.

**体验目标**　暖色分区突出权益，地区与卡种联动，适用条件和期限就近展示。

## Journey · 操作路径

**试走路径**　切换到 B 区，查看地区差别，回到 A 区确认适用条件。

`Region B` → `Compare regions` → `Region A`

After **Compare regions** look for `B · Excluded`.

## Transfer and evaluation · 迁移与验证

For a museum pass separate venue exclusions from card validity. Ask whether the pass itself has expired.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep card type and region above the warm benefit bands. If either invalidates the selected offer, show the exclusion beside its date.

地区和卡种共同筛选，失效原因紧邻权益期限。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mastercard`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Region B** and check for **Unavailable in Region B**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare regions**. Look for **B · Excluded**.
3. Use **Hide regions** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mastercard) · [Profile](../../../profiles/finance/mastercard.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

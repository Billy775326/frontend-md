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

Ask a traveler where Studio Gold works on June 30 and July 1. If they infer that the card itself expired or suggest Gate House for July 1, revise the comparison. 让旅客分别判断 6 月 30 日和 7 月 1 日可以去哪间休息室。若把单项权益到期理解为卡片失效，或仍推荐 7 月 1 日前往 Gate House，就需调整对照方式。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep card type and region above the warm benefit bands. If either invalidates the selected offer, show the exclusion beside its date. See [lounge, eligibility and retry states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/mastercard/DESIGN.md).

地区和卡种共同筛选，失效原因紧邻权益期限。

## Design preservation · 视觉保护

Warm stone and orange accents give long editorial descriptions clear entry points.

Let readers narrow benefits by region and card type. Keep eligibility and expiry beside the benefit name.

**Trade-off** — A photo carousel hides exclusions on a separate screen.

## Recheck eligibility

Compare regional restrictions against one fixed card. Show expiry with the eligible region and exclusion with the other region.

Reevaluate both region and card tier before displaying a benefit. If eligibility lookup fails mark it unknown, preserve the choice and offer retry. Keep dates beside conditions.

**交互取舍**　固定卡种对照两地权益，将有效期和排除条件分别绑定到地区。

## Lounge eligibility · 休息室适用条件

1. Keep the card and travel date fixed when changing destination. For Studio Gold, Region B excludes local partners. Gate House in Region A includes June 30 and expires on July 1. Studio Plus covers both sample visits and names a different partner in B.
2. In the UX edition compare the same visit across both regions. Offer Gate House as an alternative only when its own result is Eligible. Recompute the sentence and both results whenever any choice changes.
3. Keep failed lookups separate by tier, destination and date. Show Unknown until the traveler retries that exact combination. Preserve the other result. Return focus to the recovered status or region without switching destinations.
4. Reveal the first comparison result on expansion. Escape closes the lounge guide first and returns focus to its arrow. A second Escape collapses the comparison and returns focus to its button.

### 中文操作规则

1. 切换地区时固定卡种和出行日期。Studio Gold 在 B 区排除当地合作方，A 区 Gate House 在 6 月 30 日当天仍可用，7 月 1 日到期。Studio Plus 在两个示例日期都适用，B 区有不同的合作方。
2. 体验版以同一行程对照两地。只有 Gate House 确认可用时才提示这一替代地点。任一条件改变后重算提示及两地结果。
3. 查询失败按卡种、地区、日期分别记录，重试对应组合前显示未知。保留另一地的结果，恢复后将焦点移至查询结果或对应地区，不切换目的地。
4. 展开后让首条对照结果进入视野。按 Escape 先关闭休息室指南，焦点回到箭头。再按一次收起地区对照，焦点回到对照按钮。

[Example · 示例实现](../../../examples/gallery/mastercard.js) · [Browser checks · 浏览器验证](../../../tests/mastercard.mjs)

## Acceptance

Change region and verify an unavailable benefit is explained before opening details.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mastercard`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Region B** and check for **Unavailable in Region B**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare regions**. Look for **B · Excluded**.
3. Use **Hide regions** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mastercard) · [Profile](../../../profiles/finance/mastercard.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

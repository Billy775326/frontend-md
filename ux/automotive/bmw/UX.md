# BMW · Compare vehicle trims

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw/DESIGN.md?plain=1#L365) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw/DESIGN.md?plain=1#L418)

**给参与者的任务**　只看两种电动车配置的差别，再用毫米核对。哪些共同配置仍然保留？

## 车型配置级别对比 · User decision

A shopper comparing two electric trims wants only differing equipment in a familiar unit.

**体验目标**　浅色目录固定两款配置，切换只看差异不重置动力选择。

## Journey · 操作路径

**试走路径**　切换毫米，筛到差异项，回到全表后核对动力选择。

`Use millimetres` → `Differences only` → `Show all equipment`

After **Differences only** look for `457.2 mm` · After **Show all equipment** look for `508 mm`.

## Transfer and evaluation · 迁移与验证

For equipment catalogs normalize units before detecting differences. Ask which feature changed between trims.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep both model names above the pale specification grid as differences are filtered. A third vehicle needs a fresh check of column legibility.

差异筛选保留双车表头，新增车型先验证列宽。

## Design preservation · 视觉保护

Cream-tinted surfaces and measured corporate blue support an orderly catalogue.

Pin two trims over aligned features and switch to differences only. Preserve the chosen engine variant.

**Trade-off** — Alternating promotional pages require memorizing equipment lists.

## Protect comparison choices

Give wheel sizes a shared unit switch above the comparison. Preserve the powertrain and both trims across filtering.

Keep the two trim names aligned while scrolling. If no differences remain, offer Show all without clearing the selections. Preserve original measurement precision across unit changes.

**交互取舍**　两列同步换算轮径，只看差异时保留单位和两款电动车型。

## Acceptance

Toggle differences twice and verify both trims and powertrain remain selected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bmw`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Differences only** and check for **1 difference**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use millimetres**. Look for **457.2 mm**.
3. Use **Use inches** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bmw) · [Profile](../../../profiles/automotive/bmw.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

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

Ask which rim is larger and by how much, then switch to cabin equipment. Check whether an empty result is mistaken for lost trim choices. The illustrated Core and Sport values are fictional.

请用户比较轮辋直径并说明差多少，再切到座舱配置，观察会不会将空结果理解为车型选择丢失。Core 与 Sport 数值为虚构示例。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Use a locally scrollable comparison with pinned headers for this pair. Check the available column width again before adding a third trim. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/automotive/bmw/DESIGN.md).

两款配置使用局部滚动表格和固定列名。增加第三款之前需重新验证列宽。

## Design preservation · 视觉保护

Cream-tinted surfaces and measured corporate blue support an orderly catalogue.

Pin two trims over aligned features and switch to differences only. Preserve the chosen engine variant.

**Trade-off** — Alternating promotional pages require memorizing equipment lists.

## Protect comparison choices

Give wheel sizes a shared unit switch above the comparison. Preserve the powertrain and both trims across filtering.

Keep the two trim names aligned while scrolling. If no differences remain, offer Show all without clearing the selections. Preserve original measurement precision across unit changes.

**交互取舍**　两列同步换算轮径，只看差异时保留单位和两款电动车型。

## Compare equipment within a powertrain · 在同一动力选择下比较

1. Select single or dual motor for both trims. Keep that choice when filtering rows, changing display units or inspecting the wheels.
2. Compare the source measurements before formatting. Convert from inches using 25.4 mm per inch each time. The 18 and 20 inch rims differ by 50.8 mm. Exclude the tyre from the diameter.
3. Cabin has no differing items. Keep the two headers and offer Show all equipment within Cabin. Restore the selected unit when returning to Driving or All.
4. Scrolling within the table keeps the names visible. Close the wheel view with its button or Escape and return focus to Inspect wheels.

### 中文操作规则

1. 同时为两款车选择单电机或双电机。筛选、换算和查看车轮时均保留这一选择。
2. 使用原始尺寸判断差异。每次按 1 英寸等于 25.4 毫米从原值换算。18 与 20 英寸的轮辋相差 50.8 毫米，直径不含轮胎。
3. 座舱没有差异时保留两个列名，可在当前组中恢复全部配置。回到驾驶或全部分类后恢复已选单位。
4. 局部滚动表格时保持列名可见。通过关闭按钮或 Escape 退出轮辋视图，焦点返回检查入口。

[Example · 示例实现](../../../examples/gallery/bmw.js) · [Browser checks · 浏览器验证](../../../tests/bmw.mjs)

## Acceptance

Toggle differences twice and verify both trims and powertrain remain selected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bmw`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Differences only** and check for **1 difference**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use millimetres**. Look for **457.2 mm**.
3. Use **Use inches** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bmw) · [Profile](../../../profiles/automotive/bmw.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

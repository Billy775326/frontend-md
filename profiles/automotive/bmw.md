# BMW · Compare vehicle trims

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw/DESIGN.md)

**车型配置级别对比** — 浅色目录固定两款配置，切换只看差异不重置动力选择。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/automotive/bmw/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-bmw) · [Run locally · 离线试用](../../examples/gallery/README.md)

A shopper comparing two electric trims wants only differing equipment in a familiar unit.

**Same action · 同一步操作**　`Differences only` → `1 difference`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![BMW · DESIGN.md](../../docs/gallery/bmw-design.png)](../../docs/gallery/bmw-design.png) | [![BMW · DESIGN.md + UX.md](../../docs/gallery/bmw-design-ux.png)](../../docs/gallery/bmw-design-ux.png) |

Give wheel sizes a shared unit switch above the comparison. Preserve the powertrain and both trims across filtering. 两列同步换算轮径，只看差异时保留单位和两款电动车型。

### Try it · 试一试

**给参与者的任务**　只看两种电动车配置的差别，再用毫米核对。哪些共同配置仍然保留？

**试走路径**　切换毫米，筛到差异项，回到全表后核对动力选择。

`Use millimetres` → `Differences only` → `Show all equipment`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Use millimetres` → `457.2 mm`　·　Undo / 返回　`Use inches`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1013) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L1) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/automotive.js#L1)

</details>

<!-- gallery:end -->

## Visual evidence

Cream-tinted surfaces and measured corporate blue support an orderly catalogue.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw/DESIGN.md?plain=1#L365) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw/DESIGN.md?plain=1#L418)

## Proposed interaction

Pin two trims over aligned features and switch to differences only. Preserve the chosen engine variant.

## Trade-off

Alternating promotional pages require memorizing equipment lists.

## Acceptance case

Toggle differences twice and verify both trims and powertrain remain selected.

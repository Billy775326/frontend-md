# BMW · Compare vehicle trims

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw/DESIGN.md)

**车型配置级别对比** — 浅色目录固定两款配置，切换只看差异不重置动力选择。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1013) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L1)

[Task UX.md · 专属规范](../../ux/automotive/bmw/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![BMW · DESIGN.md](../../docs/gallery/bmw-design.png)](../../docs/gallery/bmw-design.png) | [![BMW · DESIGN.md + UX.md](../../docs/gallery/bmw-design-ux.png)](../../docs/gallery/bmw-design-ux.png) |

**UX.md**　`Use millimetres` → `457.2 mm`　·　Undo / 返回　`Use inches`

Give wheel sizes a shared unit switch above the comparison. Preserve the powertrain and both trims across filtering. 两列同步换算轮径，只看差异时保留单位和两款电动车型。

**Try · 试一试**　`Differences only` → `1 difference`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-bmw)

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

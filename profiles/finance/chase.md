# Chase · Compare account options

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md)

**账户方案比较** — 蓝色用于浏览，绿色申请入口跟随选择，提交前显示对应条件。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Repeated calls obscure conditions · 申请按钮掩盖适用条件

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Chase · Repeated calls obscure conditions](../../docs/gallery/chase-before.png) | ![Chase · Everyday Plus](../../docs/gallery/chase-ui.png) | ![Chase · Plus selected](../../docs/gallery/chase-ux.png) |

**Try · 试一试**　`Everyday Plus` → `Plus selected`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-finance)

<!-- gallery:end -->

## Visual evidence

Blue navigation and a distinct green account-opening action give browsing and commitment separate roles.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md?plain=1#L498) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md?plain=1#L586)

## Proposed interaction

Align conditions across options and place a single application step after selection.

## Trade-off

Repeating the strongest action beside every condition interrupts comparison.

## Acceptance case

Change the chosen account and verify the next step names the new option and its conditions.

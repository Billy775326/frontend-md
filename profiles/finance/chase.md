# Chase · Compare account options

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md)

**账户方案比较** — 蓝色用于浏览，绿色申请入口跟随选择，提交前显示对应条件。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/chase/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-chase) · [Run locally · 离线试用](../../examples/gallery/README.md)

A visitor comparing fictional accounts wants to check the selected minimum before proceeding.

**Same action · 同一步操作**　`Everyday Plus` → `Plus selected`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Chase · DESIGN.md](../../docs/gallery/chase-design.png)](../../docs/gallery/chase-design.png) | [![Chase · DESIGN.md + UX.md](../../docs/gallery/chase-design-ux.png)](../../docs/gallery/chase-design-ux.png) |

Compare the minimum requirement before opening an application. Retain the selected product and show its threshold again at review. 按当前账户类型核对最低余额门槛，切换产品时复核内容跟着更新。

### Try it · 试一试

**给参与者的任务**　同一组样例里，哪种账户有余额门槛？切换选择后你看到的条件属于哪一种？

**试走路径**　查看基础账户门槛，切到 Plus，核对条件，再切回无需最低额的选项。

`Review account minimum` → `Everyday Plus` → `Everyday`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Review account minimum` → `Everyday · No minimum`　·　Undo / 返回　`Close requirements`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L685) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L16) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L12) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L10)

</details>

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

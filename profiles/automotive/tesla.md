# Tesla · Resume a vehicle configuration

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md)

**车辆配置续选** — 全屏展台固定简短摘要，回到首步修改后保留兼容的后续选择。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/automotive/tesla/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-tesla) · [Run locally · 离线试用](../../examples/gallery/README.md)

A shopper revisiting paint wants to retain the compatible cabin and range choices.

**Same action · 同一步操作**　`Edit finish` → `Finish options`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Tesla · DESIGN.md](../../docs/gallery/tesla-design.png)](../../docs/gallery/tesla-design.png) | [![Tesla · DESIGN.md + UX.md](../../docs/gallery/tesla-design-ux.png)](../../docs/gallery/tesla-design-ux.png) |

Keep a compact build receipt within reach of the paint step. Refresh only the changed finish on confirmation and retain seating and range. 选漆时可以随时核对配置单，确认后只更新车漆，座位和续航保持原选项。

### Try it · 试一试

**给参与者的任务**　改成红色车漆，保留原先的座位和续航选择。哪些后续步骤需要重选？

**试走路径**　回到外观步骤，查看配置单，选红色，再核对座位和续航版本。

`Edit finish` → `Review selections` → `Use red`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Review selections` → `Cabin · Five seats`　·　Undo / 返回　`Close receipt`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1061) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L69) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L115) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/automotive.js#L55)

</details>

<!-- gallery:end -->

## Visual evidence

A full-viewport showroom image and sparse interface keep focus on one configuration step.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L160) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L83)

## Proposed interaction

Anchor a compact summary beside the next step. Provide direct links back to earlier choices without restarting.

## Trade-off

A single forward-only sequence makes late corrections expensive.

## Acceptance case

Return to the first choice from review, change it and verify compatible later options survive.

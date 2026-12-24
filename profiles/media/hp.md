# HP · Find support for a device

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md)

**设备支持查询** — 蓝色查询入口先确认设备和系统，切换型号时清除旧下载项。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/hp/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-hp) · [Run locally · 离线试用](../../examples/gallery/README.md)

A technician needs the driver for a visually similar laptop with a different model number.

**Same action · 同一步操作**　`Studio 14` → `Driver 14B`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![HP · DESIGN.md](../../docs/gallery/hp-design.png)](../../docs/gallery/hp-design.png) | [![HP · DESIGN.md + UX.md](../../docs/gallery/hp-design-ux.png)](../../docs/gallery/hp-design-ux.png) |

Tie the package check to model and OS together. Update the package identifier when the model changes so old downloads cannot carry over. 型号与系统共同决定驱动包，换机后复核包名，防止沿用旧下载。

### Try it · 试一试

**给参与者的任务**　同一系列的两台电脑需要不同驱动。为十四代机器找对软件包并核对系统。

**试走路径**　核对十三代驱动，改选十四代，确认系统和包编号，切回检查旧值。

`Verify package` → `Studio 14` → `Studio 13`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Verify package` → `13 → 13A`　·　Undo / 返回　`Close package check`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 03. Control selection](../../UX.md#03-control-selection)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L877) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L45) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L69) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L36)

</details>

<!-- gallery:end -->

## Visual evidence

White backgrounds and one electric blue signal give a device lookup clear priority.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L418) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L479)

## Proposed interaction

Accept a model name or identifier, then show the matched product and operating system above relevant resources.

## Trade-off

A single generic download list mixes incompatible revisions.

## Acceptance case

Change the matched model and verify stale downloads clear before new ones appear.

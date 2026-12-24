# BMW M · Explore a circuit lap

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md)

**赛道圈速分析** — 深色赛道图与分段时间联动，选择区段同步定位视频。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/automotive/bmw-m/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-bmw-m) · [Run locally · 离线试用](../../examples/gallery/README.md)

A circuit analyst wants the second sector duration without confusing elapsed lap time with split time.

**Same action · 同一步操作**　`Sector 2` → `00:34 — 01:02`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![BMW M · DESIGN.md](../../docs/gallery/bmw-m-design.png)](../../docs/gallery/bmw-m-design.png) | [![BMW M · DESIGN.md + UX.md](../../docs/gallery/bmw-m-design-ux.png)](../../docs/gallery/bmw-m-design-ux.png) |

Scrub between sectors using the numbered controls. Put elapsed time beside the selected interval so a driver need not subtract timestamps. 在赛段时间轴上同时核对单段用时和起止时间，换段后更新定位。

### Try it · 试一试

**给参与者的任务**　查看第四圈的第二段。该段实际用了多长时间，为什么和结束时刻不同？

**试走路径**　定位第二段，显示分段计时，切回第一段核对边界。

`Sector 2` → `Show splits` → `Sector 1`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show splits` → `34 seconds`　·　Undo / 返回　`Hide splits`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 03. Control selection](../../UX.md#03-control-selection)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1021) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L14) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L15) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/automotive.js#L11)

</details>

<!-- gallery:end -->

## Visual evidence

White uppercase type over dark motorsport photography highlights event identity.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md?plain=1#L329) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md?plain=1#L381)

## Proposed interaction

Keep a track outline beside split times. Selecting a sector seeks the recording and marks the corresponding segment.

## Trade-off

A looping highlight reel hides exact sector boundaries.

## Acceptance case

Select sector two by keyboard and verify the timeline, track and split label agree.

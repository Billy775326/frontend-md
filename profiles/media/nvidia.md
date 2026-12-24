# NVIDIA · Compare benchmark results

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md)

**性能基准对比** — 黑色标题下用白底对齐性能条，测试条件不同先标差异再比较。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/nvidia/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-nvidia) · [Run locally · 离线试用](../../examples/gallery/README.md)

A workstation buyer wants to compare frame rates without rewarding a lower resolution.

**Same action · 同一步操作**　`Compare 4K` → `Different resolutions`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![NVIDIA · DESIGN.md](../../docs/gallery/nvidia-design.png)](../../docs/gallery/nvidia-design.png) | [![NVIDIA · DESIGN.md + UX.md](../../docs/gallery/nvidia-design-ux.png)](../../docs/gallery/nvidia-design-ux.png) |

Calculate a frame-rate gap only at matched resolution. Suspend the result while showing why a mixed-resolution ranking would mislead. 同分辨率才显示帧率差，切到 4K 后立即撤下旧差值并说明条件不一致。

### Try it · 试一试

**给参与者的任务**　现在可以用帧率直接判断哪台设备更快吗？请找出需要对齐的测试条件。

**试走路径**　先算差距，切换到不同分辨率，确认排名暂停，再恢复相同条件。

`Calculate FPS gap` → `Compare 4K` → `Match resolution`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Calculate FPS gap` → `9 fps`　·　Undo / 返回　`Hide gap`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L893) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L59) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L84) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L45)

</details>

<!-- gallery:end -->

## Visual evidence

Black chapter headings introduce white detail areas with a sharp green accent.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md?plain=1#L401) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md?plain=1#L456)

## Proposed interaction

Use aligned bars for a selected workload. Keep resolution, precision and test setup beside results.

## Trade-off

A single victory figure obscures differences in test configuration.

## Acceptance case

Choose two incompatible setups and verify the view flags mismatches before ranking them.

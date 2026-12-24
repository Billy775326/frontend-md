# Vite · Identify a slow build step

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md)

**构建耗时分析** — 暗色分格按统一刻度展示耗时，键盘选中分段后核对插件与明细。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/vite/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-vite) · [Run locally · 离线试用](../../examples/gallery/README.md)

A performance engineer must identify the dominant plugin by share and verify its absolute cost.

**Same action · 同一步操作**　`Inspect transform` → `plugin: styles`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Vite · DESIGN.md](../../docs/gallery/vite-design.png)](../../docs/gallery/vite-design.png) | [![Vite · DESIGN.md + UX.md](../../docs/gallery/vite-design-ux.png)](../../docs/gallery/vite-design-ux.png) |

Normalize each build stage against total build time. Let developers inspect the longest stage without losing the relative cost. 以总构建耗时为分母换算各段占比，打开插件明细时保留比例。

### Try it · 试一试

**给参与者的任务**　要优化构建用时，先查哪个插件？说明它花了多少毫秒，约占全程多少。

**试走路径**　切换耗时占比，查看转换插件，再换回毫秒核对真实耗时。

`Show time shares` → `Inspect transform` → `Use durations`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show time shares` → `76.4%`　·　Undo / 返回　`Use durations`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L325) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L209) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L260) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L173)

</details>

<!-- gallery:end -->

## Visual evidence

Violet emphasis and hairline cells divide a dark canvas into measurable sections.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L477) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L536)

## Proposed interaction

Align timings on a shared scale. Select a segment for the plugin and elapsed time, with a textual breakdown below.

## Trade-off

A single animated total conceals where time was spent.

## Acceptance case

Select the slowest segment by keyboard and verify its plugin and duration match the breakdown.

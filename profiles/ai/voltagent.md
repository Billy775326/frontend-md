# VoltAgent · Inspect agent events

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md)

**智能体事件排查** — 深色日志用亮绿定位当前事件，查看旧失败时暂停跟随并提示新增数量。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/voltagent/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-voltagent) · [Run locally · 离线试用](../../examples/gallery/README.md)

An on-call engineer needs to read one timeout while the event stream continues.

**Same action · 同一步操作**　`Pause and inspect` → `3 newer events`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![VoltAgent · DESIGN.md](../../docs/gallery/voltagent-design.png)](../../docs/gallery/voltagent-design.png) | [![VoltAgent · DESIGN.md + UX.md](../../docs/gallery/voltagent-design-ux.png)](../../docs/gallery/voltagent-design-ux.png) |

Isolate the failure line without consuming buffered events. Preserve the pause state and show the newer count while the filter is active. 单独查失败行时保留暂停位置和新事件计数，恢复跟随后仍可切回完整日志。

### Try it · 试一试

**给参与者的任务**　你正在读一次超时，后面还有日志到达。读完怎样追上最新事件，期间漏了几条？

**试走路径**　暂停定位超时，只看失败，取消筛选再恢复跟随。

`Pause and inspect` → `Failures only` → `All events` → `3 newer events · Resume`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Failures only` → `1 timeout`　·　Undo / 返回　`All events`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L181) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L235) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L358) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L203)

</details>

<!-- gallery:end -->

## Visual evidence

An electric-green accent on near-black surfaces and editor mockups support concentrated log reading.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L357) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L415)

## Proposed interaction

Reserve green for the selected trace cursor. Pair each event with an explicit outcome and pause following the live tail during inspection.

## Trade-off

Coloring every successful event green overwhelms the current selection.

## Acceptance case

Pause on an older failure and append new events. Selection stays fixed and a count offers a way back to live output.

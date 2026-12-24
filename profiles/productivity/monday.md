# monday.com · Update work status inline

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md)

**工作状态快速更新** — 多色状态格直接切换并显示文字，保存失败只还原对应行。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/monday/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-monday) · [Run locally · 离线试用](../../examples/gallery/README.md)

A project lead needs to distinguish a locally chosen status from a confirmed update.

**Same action · 同一步操作**　`Mark ready` → `Preview · Ready`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![monday.com · DESIGN.md](../../docs/gallery/monday-design.png)](../../docs/gallery/monday-design.png) | [![monday.com · DESIGN.md + UX.md](../../docs/gallery/monday-design-ux.png)](../../docs/gallery/monday-design-ux.png) |

Rehearse a failed status save only on Preview. Restore that cell and keep the other owner and status untouched, then allow retry. 模拟单行保存失败，恢复原状态并保留重试，另一行无需回滚。

### Try it · 试一试

**给参与者的任务**　把预览任务标成就绪，但这次保存没成功。谁需要重试，文案任务有变化吗？

**试走路径**　标记就绪，模拟保存失败，重回编辑，检查另一行状态未变化。

`Mark ready` → `Simulate save failure` → `Retry editing`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Simulate save failure` → `Preview unchanged`　·　Undo / 返回　`Retry editing`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 03. Control selection](../../UX.md#03-control-selection)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L557) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L106) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L119) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L80)

</details>

<!-- gallery:end -->

## Visual evidence

Multiple status colors coexist with a distinct indigo action accent.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L455) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L530)

## Proposed interaction

Put a labeled status picker directly in the status cell. Announce the result and restore the old value on rejection.

## Trade-off

A full editor for each routine change slows sequential updates.

## Acceptance case

Change two rows and reject the second. Only its previous status returns.

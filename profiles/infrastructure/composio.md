# Composio · Connect an integration

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md)

**外部工具接入** — 深色面板先列目标账号与权限，蓝色连接操作取消后保持未连接。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/composio/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-composio) · [Run locally · 离线试用](../../examples/gallery/README.md)

A workspace owner wants to back out of a calendar authorization without granting even partial access.

**Same action · 同一步操作**　`Cancel authorization` → `Disconnected`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Composio · DESIGN.md](../../docs/gallery/composio-design.png)](../../docs/gallery/composio-design.png) | [![Composio · DESIGN.md + UX.md](../../docs/gallery/composio-design-ux.png)](../../docs/gallery/composio-design-ux.png) |

Translate requested access into a read and write summary beside the target account. After cancellation show that neither permission was granted. 按读写分解本次授权，取消后显示未授予任何权限，防止把申请当成已连接。

### Try it · 试一试

**给参与者的任务**　想看日历连接会索取哪些权限，但暂时不授予。退出后对方能读到什么？

**试走路径**　检查读取范围，取消授权，重新查看账号，核对实际授权状态。

`Review permission scope` → `Cancel authorization` → `Review access`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Review permission scope` → `Read requested`　·　Undo / 返回　`Hide scope`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L365) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L49) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L47) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L28)

</details>

<!-- gallery:end -->

## Visual evidence

A concentrated electric blue accent separates deliberate actions from dark technical panels.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md?plain=1#L342) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md?plain=1#L392)

## Proposed interaction

Show the destination account and requested capabilities before connection. Keep a test action beside the confirmed account.

## Trade-off

An instant connect tile obscures which workspace receives access.

## Acceptance case

Cancel authorization, return and verify the integration is still labeled disconnected.

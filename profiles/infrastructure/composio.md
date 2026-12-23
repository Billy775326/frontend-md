# Composio · Connect an integration

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md)

**外部工具接入** — 深色面板先列目标账号与权限，蓝色连接操作取消后保持未连接。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — No account or scope review · 授权前看不到账号与范围

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Composio · No account or scope review](../../docs/gallery/composio-before.png) | ![Composio · Cancel authorization](../../docs/gallery/composio-ui.png) | ![Composio · Disconnected](../../docs/gallery/composio-ux.png) |

**Try · 试一试**　`Cancel authorization` → `Disconnected`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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

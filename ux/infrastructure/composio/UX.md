# Composio · Connect an integration

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md?plain=1#L342) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md?plain=1#L392)

**给参与者的任务**　想看日历连接会索取哪些权限，但暂时不授予。退出后对方能读到什么？

## 外部工具接入 · User decision

A workspace owner wants to back out of a calendar authorization without granting even partial access.

**体验目标**　深色面板先列目标账号与权限，蓝色连接操作取消后保持未连接。

## Journey · 操作路径

**试走路径**　检查读取范围，取消授权，重新查看账号，核对实际授权状态。

`Review permission scope` → `Cancel authorization` → `Review access`

After **Cancel authorization** look for `Disconnected`.

## Transfer and evaluation · 迁移与验证

For delegated inbox access name the grant recipient. Ask what the connector may currently read and flag any assumed consent.

## Control choice and limits · 控件与适用边界

[Temporary dialog · 临时弹窗](../../../patterns/overlays/dialog.md)　Return from authorization to the blue connector trigger. If the provider changes the signed-in account, show the new identity before linking it.

取消授权回到连接按钮，服务商换账号后重核身份。

## Design preservation · 视觉保护

A concentrated electric blue accent separates deliberate actions from dark technical panels.

Show the destination account and requested capabilities before connection. Keep a test action beside the confirmed account.

**Trade-off** — An instant connect tile obscures which workspace receives access.

## Handle revoked consent

Translate requested access into a read and write summary beside the target account. After cancellation show that neither permission was granted.

Keep the account and workspace visible above the permission list. On callback failure verify authorization before claiming success. Return focus to Connect on cancellation.

**交互取舍**　按读写分解本次授权，取消后显示未授予任何权限，防止把申请当成已连接。

## Acceptance

Cancel authorization, return and verify the integration is still labeled disconnected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#composio`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Cancel authorization** and check for **Disconnected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review permission scope**. Look for **Read requested**.
3. Use **Hide scope** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-composio) · [Profile](../../../profiles/infrastructure/composio.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

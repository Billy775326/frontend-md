# Composio · Connect an integration

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md?plain=1#L342) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md?plain=1#L392)

**外部工具接入**　深色面板先列目标账号与权限，蓝色连接操作取消后保持未连接。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#composio`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Cancel authorization** and check for **Disconnected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review permission scope**. Look for **Read requested**.
3. Use **Hide scope** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-composio) · [Profile](../../../profiles/infrastructure/composio.md) · [All UX specs](../../README.md#infrastructure)

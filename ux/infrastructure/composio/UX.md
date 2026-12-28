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

After cancelling, ask which account Studio can read. Then interrupt the callback. Check whether the participant distinguishes no grant from an unverified result before trying again. 取消后请参与者说明 Studio 能读取哪个账号，再模拟回调中断。观察其能否区分未授权与尚未核实，并在重试前先查询状态。

## Control choice and limits · 控件与适用边界

[Temporary dialog · 临时弹窗](../../../patterns/overlays/dialog.md)　Return from authorization to the blue connector trigger. If the provider changes the signed-in account, show the new identity before linking it. See [permission states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/composio/DESIGN.md).

取消授权回到连接按钮，服务商换账号后重核身份。

## Design preservation · 视觉保护

A concentrated electric blue accent separates deliberate actions from dark technical panels.

Show the destination account and requested capabilities before connection. Keep a test action beside the confirmed account.

**Trade-off** — An instant connect tile obscures which workspace receives access.

## Handle revoked consent

Translate requested access into a read and write summary beside the target account. After cancellation show that neither permission was granted.

Keep the account and workspace visible above the permission list. On callback failure verify authorization before claiming success. Return focus to Connect on cancellation.

**交互取舍**　按读写分解本次授权，取消后显示未授予任何权限，防止把申请当成已连接。

## Calendar access lifecycle · 日历授权流程

1. Studio requests busy intervals only. Reviewing the scope or its example cannot grant access. Changing the sample account closes the preview. Repeat the current identity in the confirmation dialog.
2. Open Connect calendar with Cancel focused. Cancel, Escape and Cancel authorization grant nothing and return focus to Connect calendar. Review access returns to the request for that account.
3. Interrupt callback leaves read access unverified. Offer a status check before another attempt. The offline provider fixture returns no grant. Never infer a refusal from the interruption alone.
4. Allow read access enables a local test that returns one busy interval without event details. Keep connection or Escape preserves the grant and test result. Confirm revocation removes both and returns focus to Connect calendar.
5. These accounts, scope strings and responses are fictional. The demo has no OAuth callback or live provider. An integration must check the returned account, workspace and effective grants before testing.

### 中文操作规则

1. Studio 仅申请忙闲时段。查看权限和示例不会授予权限。切换示例账号会收起预览，确认弹窗再次显示当前身份。
2. 打开连接确认时默认聚焦取消。点击取消、按 Esc 或在页面取消授权均不授予权限，并聚焦连接按钮。重新查看时保留本次账号。
3. 模拟回调中断时，读取权限尚未核实。重试前先提供状态查询，本地示例返回未授予。不能仅根据中断认定用户拒绝。
4. 只读授权后可测试，返回一条不含事件详情的忙闲时段。保留连接或按 Esc 会保留授权及测试结果，确认撤销则清除两者并聚焦连接按钮。
5. 账号、权限标识和响应均为虚构样本，示例不接入真实 OAuth 回调或服务商。实际接入时应核对回调账号、工作区与生效权限后再测试。

[Example · 示例实现](../../../examples/gallery/composio.js) · [Browser checks · 浏览器验证](../../../tests/composio.mjs)

## Acceptance

Cancel authorization, return and verify the integration is still labeled disconnected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#composio`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Cancel authorization** and check for **Disconnected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review permission scope**. Look for **Read requested**.
3. Use **Hide scope** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-composio) · [Profile](../../../profiles/infrastructure/composio.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

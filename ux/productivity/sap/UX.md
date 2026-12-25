# SAP · Approve a purchase request

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md?plain=1#L434) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md?plain=1#L503)

**给参与者的任务**　这张采购申请是否在你的权限内？差额是多少，应由谁接手？

## 采购审批 · User decision

A delegated approver needs to determine the authority gap before routing a purchase.

**体验目标**　灰白审批区集中申请人、金额和例外，超出权限时解释限制。

## Journey · 操作路径

**试走路径**　进入申请，计算超出额度的部分，返回队列前说明由谁处理。

`Review request` → `Check approval gap` → `Close calculation` → `Return to queue`

After **Check approval gap** look for `$1,620`.

## Transfer and evaluation · 迁移与验证

For expense policies evaluate currency and role together. Ask who can act and reject any answer that treats review as approval.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the approval decision beside amount and exceptions. When authority is insufficient, replace approval with the eligible escalation route.

金额和例外紧邻审批，越权时提供可用升级路径。

## Design preservation · 视觉保护

Restrained white panels, gray chrome and a single blue accent favor structured review.

Keep requester, amount and exceptions together. Enable the approval step only for an eligible reviewer.

**Trade-off** — Immediate approvals in the list skip the exception context.

## Handle an approval exception

Show the approval gap on the request before opening review. Route the exception to finance and keep requester and amount together.

Recheck delegated authority on the server. If limits change, reopen review with the revised amount and preserve the request. Keep routing separate from approval.

**交互取舍**　打开审批前先算出超额部分，列明申请方和财务转交路径，超限不允许直接批准。

## Acceptance

Open a request outside the reviewer's scope. Explain the restriction and verify no approval is offered.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sap`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Review request** and check for **Outside your limit**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check approval gap**. Look for **$1,620 over limit**.
3. Use **Close calculation** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sap) · [Profile](../../../profiles/productivity/sap.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

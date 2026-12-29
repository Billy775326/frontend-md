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

Compare the two editions after a quote changes from $2,000 to $2,240. Ask who reviews the order and which amount Finance receives. If participants name only the $240 gap or mistake routing for approval, revisit the decision text. 将报价从 2,000 美元调整为 2,240 美元，对照两版，请参与者说明谁来审批、财务接手的金额是多少。若回答只转交 240 美元或把转交当作批准，应修改决定区的说明。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the approval decision beside amount and exceptions. When authority is insufficient, replace approval with the eligible escalation route. See [approval control states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/sap/DESIGN.md).

金额和例外紧邻审批，越权时提供可用升级路径。

## Design preservation · 视觉保护

Restrained white panels, gray chrome and a single blue accent favor structured review.

Keep requester, amount and exceptions together. Enable the approval step only for an eligible reviewer.

**Trade-off** — Immediate approvals in the list skip the exception context.

## Handle an approval exception

Show the approval gap on the request before opening review. Route the exception to finance and keep requester and amount together.

Recheck delegated authority on the server. If limits change, reopen review with the revised amount and preserve the request. Keep routing separate from approval.

**交互取舍**　打开审批前先算出超额部分，列明申请方和财务转交路径，超限不允许直接批准。

## Review the current quote · 复核当前报价

1. Keep the selected request and its team together. In the queue or review, open the calculation for that request only. Escape closes it first and restores focus. Returning to the queue selects the same request.
2. Show the decision heading before the commitment control in keyboard order. Repeated Enter on review must never approve. An active delegation includes its exact limit. Route the entire over-limit request to Finance and leave approval pending.
3. When a quote or delegation changes, invalidate the old review. Announce the change, disable the decision and move focus to Review changes. Recalculate from the current quantity, price and authority. Production systems must verify the quote version and delegation at submission on the server.
4. Keep the recorded amount, reviewer limit and outcome together. A later permission change cannot rewrite a completed review. Reset clears all three local examples.

### 中文操作规则

1. 选中的申请与申请方一起展示。在队列或复核页只展开当前单据的算式。按 Escape 优先关闭算式并恢复焦点。回到队列后仍选中原单据。
2. 进入复核后焦点先到权限结论，连续按 Enter 不得批准。授权有效且恰好达到额度时可以批准。超额则整单转交财务，审批仍待完成。
3. 报价或授权变化时使原复核失效，播报变化，禁用决定按钮并将焦点移至重新复核。按当前数量、单价和权限重算。接入真实系统时由服务端在提交时校验报价版本和授权。
4. 已处理记录保留当时的金额、额度和结果。之后的权限变化不能改写历史。重置会恢复全部三张模拟单据。

[Example · 示例实现](../../../examples/gallery/sap.js) · [Browser checks · 浏览器验证](../../../tests/sap.mjs)

## Acceptance

Open a request outside the reviewer's scope. Explain the restriction and verify no approval is offered.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sap`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Review request** and check for **Outside your limit**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check approval gap**. Look for **$1,620 over limit**.
3. Use **Close calculation** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sap) · [Profile](../../../profiles/productivity/sap.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

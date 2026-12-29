# PayPal · Check a payment request

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md?plain=1#L442)

**给参与者的任务**　两个请求金额相同。找出那笔车票请求，核对请求人和编号，先不付款。

## 收款请求核对 · User decision

A recipient has two equal requests and must find the one for train tickets by requester and ID.

**体验目标**　大号金额紧邻币种和请求方，同额请求在窄屏也能区分。

## Journey · 操作路径

**试走路径**　先核对 91 的请求人，切到 92 找出车票，再回到原请求。

`Verify requester` → `Request 92` → `Request 91`

After **Request 92** look for `Rina Patel` · After **Request 91** look for `Evan Park`.

## Transfer and evaluation · 迁移与验证

Ask someone to identify the train request, then withdraw it during review. If they read a field match as proof that a withdrawn request is still open, change the result hierarchy. 请参与者找到车票请求，再在复核途中模拟撤回。如果参与者把字段一致误读成请求仍有效，就需调整结果层级。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep sender and currency against the large amount at phone width. When two requests match, reveal the request ID before any decision. See [request, evidence and review states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/paypal/DESIGN.md).

窄屏金额旁保留请求方和币种，同额同人再核对请求号。

## Design preservation · 视觉保护

Bold black type on white makes a single amount prominent against occasional colored sections.

Keep requester identity, currency and purpose adjacent to the amount. Separate declining from continuing.

**Trade-off** — An oversize amount alone can hide a mistaken recipient.

## Prevent wrong-recipient actions

Resolve equal amounts by requester and purpose. Show the selected request ID with the currency in the review step, including on phones.

Require identity, reason, amount and currency together before confirmation. If request status changes, stop and reload the request. Return to its ID after cancellation.

**交互取舍**　同额请求在复核时把姓名、用途、请求号和币种一起展示，避免选错人。

## Same amount, different requests · 同额请求核对

1. Keep both fictional USD 48 requests distinct by ID. #91 is for Evan Park and studio supplies. #92 is for Rina Patel and train tickets. Switching requests retains the open verification view and recomputes every field.
2. Compare the requester, ID, purpose and amount with currency against the saved trip. These are local record comparisons. Only the matching request offers Save review. The other review offers a route to #92.
3. Focus Cancel on opening review. Cancel or Escape returns to the same request and review button. If verification is still open, another Escape closes it. A saved review is local to the selected ID and reversible. No payment is initiated.
4. Simulate withdrawal inside review. Close the dialog and discard the previous match immediately. Keep the affected request unavailable until reload reports its withdrawal. Keep the other request intact. Restore sample resets only that request.

### 中文操作规则

1. 两笔虚构请求均为 48 美元，用编号区分。91 号是 Evan Park 的工作室用品，92 号是 Rina Patel 的车票。切换时保持核对区展开，重新核对每一项。
2. 用行程记录核对请求人、编号、用途及含币种的金额。核对只涉及本地记录。仅匹配请求提供保存复核的操作，另一笔提供前往 92 号的入口。
3. 打开复核弹窗时焦点落在取消按钮。取消或按 Escape 回到同一请求的复核按钮。若核对区仍展开，再按 Escape 将其收起。复核结果仅在本地对所选编号生效，可以撤销。全程不会发起付款。
4. 在复核中模拟撤回，关闭弹窗并立即清除此前的匹配结论。暂停该笔复核，重新加载后显示已撤回。另一笔不受影响，恢复样例也只重置当前请求。

[Example · 示例实现](../../../examples/gallery/paypal.js) · [Browser checks · 浏览器验证](../../../tests/paypal.mjs)

## Acceptance

Review two requests for the same amount. Their identities and references remain distinguishable at mobile width.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#paypal`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Request 92** and check for **Rina Patel**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Verify requester**. Look for **Evan Park · #91**.
3. Use **Close verification** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-paypal) · [Profile](../../../profiles/finance/paypal.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

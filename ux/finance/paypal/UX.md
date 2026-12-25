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

In shared expenses expose purpose alongside amount. Ask for the request number and record any reliance on amount alone.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep sender and currency against the large amount at phone width. When two requests match, reveal the request ID before any decision.

窄屏金额旁保留请求方和币种，同额同人再核对请求号。

## Design preservation · 视觉保护

Bold black type on white makes a single amount prominent against occasional colored sections.

Keep requester identity, currency and purpose adjacent to the amount. Separate declining from continuing.

**Trade-off** — An oversize amount alone can hide a mistaken recipient.

## Prevent wrong-recipient actions

Resolve equal amounts by requester and purpose. Show the selected request ID with the currency in the review step, including on phones.

Require identity, reason, amount and currency together before confirmation. If request status changes, stop and reload the request. Return to its ID after cancellation.

**交互取舍**　同额请求在复核时把姓名、用途、请求号和币种一起展示，避免选错人。

## Acceptance

Review two requests for the same amount. Their identities and references remain distinguishable at mobile width.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#paypal`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Request 92** and check for **Rina Patel**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Verify requester**. Look for **Evan Park · #91**.
3. Use **Close verification** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-paypal) · [Profile](../../../profiles/finance/paypal.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

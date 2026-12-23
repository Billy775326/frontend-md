# PayPal · Check a payment request

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md?plain=1#L442)

**收款请求核对**　大号金额紧邻币种和请求方，同额请求在窄屏也能区分。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#paypal`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Request 92** and check for **Rina Patel**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Verify requester**. Look for **Evan Park · #91**.
3. Use **Close verification** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-paypal) · [Profile](../../../profiles/finance/paypal.md) · [All UX specs](../../README.md#finance)

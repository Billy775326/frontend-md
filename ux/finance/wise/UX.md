# Wise · Review a transfer quote

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L429)

**转账报价复核**　粗体并列两端金额，过期保留输入，更新费用后重新核对。

## Design fit

Heavy display numbers and lime accents create a hierarchy for paired amounts.

Show sending and receiving amounts together with labeled fees and expiry. Require review of changed terms.

**Trade-off** — A single large rate can obscure the net amount.

## Review new terms

Break out the fee before exchange. After refresh, show the recipient delta against the expired quote and retain the send amount.

When a quote expires disable confirmation and retain the entered amount. A failed refresh leaves the expired status visible. Reconfirm any fee or exchange change with both currencies named.

**交互取舍**　先扣费再换算，更新报价后对照旧值标出到账差额，汇出金额不变。

## Acceptance

Expire a quote during review. Preserve the entered amount and display revised terms before proceeding.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#wise`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Refresh expired quote** and check for **€115.20**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show conversion math**. Look for **£97 × 1.20**.
3. Use **Hide conversion** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-wise) · [Profile](../../../profiles/finance/wise.md) · [All UX specs](../../README.md#finance)

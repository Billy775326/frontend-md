# Coinbase · Review asset activity

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L390) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L437)

**资产变动核对**　白底按资产分组，待处理与已完成分开，凭据随同一标识更新。

## Design fit

White surfaces and a single blue accent leave room for transaction detail.

Group activity by asset with unit and timestamp attached to every amount. Open a read-only receipt from the reference.

**Trade-off** — Combining balances and pending changes into one number obscures status.

## Reconcile pending activity

Reconcile the balance by transaction ID. Move the transfer from pending to settled only once and show the arithmetic on the receipt.

Key the receipt and balance adjustment to one transfer reference. A duplicate completion must have no second effect. An unknown status requires refresh before another action.

**交互取舍**　打开同一流水凭据，待入账金额单列，完成后核对余额只增加一次。

## Acceptance

Open a pending item, then complete it in the fixture. The same reference updates once.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#coinbase`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Complete transfer** and check for **Settled balance · 8**.
2. Reset, select **DESIGN.md + UX.md**, then choose **View TR-907 receipt**. Look for **Pending · 3 AUR**.
3. Use **Close receipt** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-coinbase) · [Profile](../../../profiles/finance/coinbase.md) · [All UX specs](../../README.md#finance)

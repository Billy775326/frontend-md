# mydealz · Check whether an offer still applies

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md?plain=1#L422)

**优惠有效性核对**　白色信息卡分开展示热度和有效性，过期保留评价并移除兑换入口。

## Design fit

A dense white card feed and recurring green cues support scanning many short-lived offers.

Keep merchant, conditions and expiry on the card. Separate community opinion from verified availability.

**Trade-off** — A vote count alone can make an expired offer look current.

## Separate popularity and validity

Separate historic votes from current eligibility. Keep the conditions readable after expiry and remove any suggestion of redemption.

Recheck expiry at redemption time. When the offer ends, remove redemption and keep the historical comments and terms. Announce the state change to a reader already on the offer.

**交互取舍**　把历史票数和当前资格分开，过期后保留条件和评价，移除可兑换暗示。

## Acceptance

Expire a popular offer and verify its vote history remains while the redemption action disappears.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mydealz`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Expire offer** and check for **Offer ended**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check eligibility**. Look for **Membership required**.
3. Use **Hide eligibility** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mydealz) · [Profile](../../../profiles/commerce/mydealz.md) · [All UX specs](../../README.md#commerce)

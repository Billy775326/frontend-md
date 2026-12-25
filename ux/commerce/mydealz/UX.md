# mydealz · Check whether an offer still applies

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md?plain=1#L422)

**给参与者的任务**　一条热门优惠已经过期。有很多人投票是否意味着你仍然能用兑换码？

## 优惠有效性核对 · User decision

A bargain hunter needs to distinguish community interest from a currently usable promotion.

**体验目标**　白色信息卡分开展示热度和有效性，过期保留评价并移除兑换入口。

## Journey · 操作路径

**试走路径**　先核对会员要求，让优惠过期，再回到有效状态复核可用性。

`Check eligibility` → `Expire offer` → `View active offer`

After **Expire offer** look for `Offer ended` · After **View active offer** look for `Membership required`.

## Transfer and evaluation · 迁移与验证

For event listings keep past ratings separate from ticket availability. Count attempts to redeem an expired code.

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Give expiry a separate line from the heat score. Renewed terms warrant a new offer link so comments on the old price remain intelligible.

热度独立于有效期，新条款另开优惠入口。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mydealz`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Expire offer** and check for **Offer ended**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check eligibility**. Look for **Membership required**.
3. Use **Hide eligibility** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mydealz) · [Profile](../../../profiles/commerce/mydealz.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

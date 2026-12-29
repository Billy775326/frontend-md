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

After restocking an expired offer, ask whether the 482 votes make the code usable. If readers still attempt to claim the old price, revise the distinction between stock and code status. 已过期的优惠补货后，询问 482 票是否说明还能用码。若参与者仍试图领取旧优惠，应加强库存和优惠码状态的区分。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Give expiry a separate line from the heat score. Renewed terms warrant a new offer link so comments on the old price remain intelligible. See [voting, price and availability states](https://github.com/Billy775326/frontend-md/blob/main/ux/commerce/mydealz/DESIGN.md).

热度独立于有效期，新条款另开优惠入口。

## Design preservation · 视觉保护

A dense white card feed and recurring green cues support scanning many short-lived offers.

Keep merchant, conditions and expiry on the card. Separate community opinion from verified availability.

**Trade-off** — A vote count alone can make an expired offer look current.

## Separate popularity and validity

Separate historic votes from current eligibility. Keep the conditions readable after expiry and remove any suggestion of redemption.

Recheck expiry at redemption time. When the offer ends, remove redemption and keep the historical comments and terms. Announce the state change to a reader already on the offer.

**交互取舍**　把历史票数和当前资格分开，过期后保留条件和评价，移除可兑换暗示。

## After a popular deal expires · 热门优惠到期后

1. Count one local vote per reader. Switching from cold to hot changes the score without adding another vote. Press the same arrow again to withdraw. Freeze the score and vote count when the offer ends.
2. Track inventory and code validity independently. Sold out removes the claim action while the code is still valid. Restocking an expired offer cannot restore the action. View active offer replays the earlier example and keeps the chosen inventory state.
3. Keep the eligibility disclosure open across stock and code changes. Update its rows, preserve saved status and open replies, announce the change and focus the availability message in the UX version.
4. Require the sample membership check before showing the example code. A failed check returns focus to membership and retains the expiry simulation. Clear the error when corrected. Cancel or Escape drops the draft.
5. Recheck the offer at confirmation. A simulated late expiry closes the dialog, focuses the new status and leaves no code action. The successful branch displays a fictional code locally. No order or merchant request is made.

### 中文操作规则

1. 每位读者本地计一票。由冷改热只改热度，不增加第二票。再次按同一箭头撤票。优惠结束时冻结热度与票数。
2. 库存和优惠码分别维护。缺货时即使码仍有效也移除领码入口。已过期时补货不能恢复领码。查看有效优惠仅回放此前的示例，保留已选库存状态。
3. 改库存或有效性时保留资格区展开状态并更新各项，保留收藏与展开的回复。体验版播报变化并聚焦可用性提示。
4. 展示示例码前核对模拟会员状态。校验失败回焦会员勾选项并保留过期模拟选项。纠正后清除错误。取消或按 Escape 放弃草稿。
5. 确认时再次核对有效性。模拟临时过期会关闭弹窗，聚焦新的状态说明并移除领码入口。正常分支仅在本地展示虚构优惠码，不会下单或请求商家。

[Example · 示例实现](../../../examples/gallery/mydealz.js) · [Browser checks · 浏览器验证](../../../tests/mydealz.mjs)

## Acceptance

Expire a popular offer and verify its vote history remains while the redemption action disappears.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mydealz`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Expire offer** and check for **Offer ended**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check eligibility**. Look for **Membership required**.
3. Use **Hide eligibility** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mydealz) · [Profile](../../../profiles/commerce/mydealz.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

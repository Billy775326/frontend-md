# mydealz · Check whether an offer still applies

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md)

**优惠有效性核对** — 白色信息卡分开展示热度和有效性，过期保留评价并移除兑换入口。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/commerce/mydealz/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-mydealz) · [Run locally · 离线试用](../../examples/gallery/README.md)

A bargain hunter needs to distinguish community interest from a currently usable promotion.

**Same action · 同一步操作**　`Expire offer` → `Offer ended`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![mydealz · DESIGN.md](../../docs/gallery/mydealz-design.png)](../../docs/gallery/mydealz-design.png) | [![mydealz · DESIGN.md + UX.md](../../docs/gallery/mydealz-design-ux.png)](../../docs/gallery/mydealz-design-ux.png) |

Separate historic votes from current eligibility. Keep the conditions readable after expiry and remove any suggestion of redemption. 把历史票数和当前资格分开，过期后保留条件和评价，移除可兑换暗示。

### Try it · 试一试

**给参与者的任务**　一条热门优惠已经过期。有很多人投票是否意味着你仍然能用兑换码？

**试走路径**　先核对会员要求，让优惠过期，再回到有效状态复核可用性。

`Check eligibility` → `Expire offer` → `View active offer`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check eligibility` → `Membership required`　·　Undo / 返回　`Hide eligibility`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L797) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L24) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L42) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/commerce.js#L18)

</details>

<!-- gallery:end -->

## Visual evidence

A dense white card feed and recurring green cues support scanning many short-lived offers.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md?plain=1#L422)

## Proposed interaction

Keep merchant, conditions and expiry on the card. Separate community opinion from verified availability.

## Trade-off

A vote count alone can make an expired offer look current.

## Acceptance case

Expire a popular offer and verify its vote history remains while the redemption action disappears.

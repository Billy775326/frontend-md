# mydealz · Check whether an offer still applies

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mydealz/DESIGN.md)

**优惠有效性核对** — 白色信息卡分开展示热度和有效性，过期保留评价并移除兑换入口。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L797) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L24)

[Task UX.md · 专属规范](../../ux/commerce/mydealz/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L42)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![mydealz · DESIGN.md](../../docs/gallery/mydealz-design.png)](../../docs/gallery/mydealz-design.png) | [![mydealz · DESIGN.md + UX.md](../../docs/gallery/mydealz-design-ux.png)](../../docs/gallery/mydealz-design-ux.png) |

**UX.md**　`Check eligibility` → `Membership required`　·　Undo / 返回　`Hide eligibility`

Separate historic votes from current eligibility. Keep the conditions readable after expiry and remove any suggestion of redemption. 把历史票数和当前资格分开，过期后保留条件和评价，移除可兑换暗示。

**Try · 试一试**　`Expire offer` → `Offer ended`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-mydealz)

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

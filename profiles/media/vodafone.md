# Vodafone · Check mobile plan allowances

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md)

**通信套餐余量核对** — 白底分列流量、分钟与漫游额度，各自显示单位和重置日期。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L973) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L223)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Vodafone · DESIGN.md](../../docs/gallery/vodafone-design.png)](../../docs/gallery/vodafone-design.png) | [![Vodafone · DESIGN.md + UX.md](../../docs/gallery/vodafone-design-ux.png)](../../docs/gallery/vodafone-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`May cycle` → `Resets June 1`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-vodafone)

<!-- gallery:end -->

## Visual evidence

Large photographic headlines transition to white content bands for practical details.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L427)

## Proposed interaction

Use distinct labeled meters for data, minutes and roaming. Keep the reset date adjacent to each allowance.

## Trade-off

An aggregate percentage mixes unrelated units and periods.

## Acceptance case

Change billing period and verify each meter shows the right unit, date and remaining allowance.

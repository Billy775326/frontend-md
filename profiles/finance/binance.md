# Binance · Monitor a market watchlist

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md)

**行情自选观察** — 黑底用黄色定位关注项，数据延迟显示时间，更新不打乱当前行。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L677) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L1)

[Task UX.md · 专属规范](../../ux/finance/binance/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Binance · DESIGN.md](../../docs/gallery/binance-design.png)](../../docs/gallery/binance-design.png) | [![Binance · DESIGN.md + UX.md](../../docs/gallery/binance-design-ux.png)](../../docs/gallery/binance-design-ux.png) |

**UX.md**　`Compare timestamps` → `Quotes aligned`　·　Undo / 返回　`Hide timing`

Keep the watched instrument fixed. Compare quote timestamps directly so readers can distinguish a stale row from a market move. 固定关注标的，比较两行更新时间，暂停后用文字标出时间差。

**Try · 试一试**　`Pause updates` → `Delayed`

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-binance)

<!-- gallery:end -->

## Visual evidence

A bright yellow signal on near-black surfaces draws attention within dense numerical rows.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md?plain=1#L434) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md?plain=1#L489)

## Proposed interaction

Use emphasis for the watched instrument and align timestamps with values. Mark delayed rows explicitly.

## Trade-off

A continuously resorted grid moves targets beneath the pointer.

## Acceptance case

Freeze one feed and update another. The stale row keeps its timestamp and position.

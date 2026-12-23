# Binance · Monitor a market watchlist

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md)

**行情自选观察** — 黑底用黄色定位关注项，数据延迟显示时间，更新不打乱当前行。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Price has no freshness indicator · 行情没有更新时间

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Binance · Price has no freshness indicator](../../docs/gallery/binance-before.png) | ![Binance · Pause updates](../../docs/gallery/binance-ui.png) | ![Binance · Delayed](../../docs/gallery/binance-ux.png) |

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

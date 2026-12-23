# Kraken · Set a threshold alert

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md)

**阈值提醒设置** — 紫色突出当前条件，保存前用完整语句复核方向和阈值。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Threshold direction is missing · 阈值缺少触发方向

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Kraken · Threshold direction is missing](../../docs/gallery/kraken-before.png) | ![Kraken · Below](../../docs/gallery/kraken-ui.png) | ![Kraken · falls below](../../docs/gallery/kraken-ux.png) |

**Try · 试一试**　`Below` → `falls below`

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-finance)

<!-- gallery:end -->

## Visual evidence

Purple emphasis on white gives the active rule a clear focal point.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L92) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L55)

## Proposed interaction

Group instrument, direction and threshold into a readable condition. Preview the alert sentence before saving.

## Trade-off

An isolated numeric input leaves the comparison direction ambiguous.

## Acceptance case

Change above to below and verify the preview and saved rule match.

# Kraken · Set a threshold alert

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md)

**阈值提醒设置** — 紫色突出当前条件，保存前用完整语句复核方向和阈值。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L701) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L42)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Kraken · DESIGN.md](../../docs/gallery/kraken-design.png)](../../docs/gallery/kraken-design.png) | [![Kraken · DESIGN.md + UX.md](../../docs/gallery/kraken-design-ux.png)](../../docs/gallery/kraken-design-ux.png) |

Check conditions before acting. Show the result beside the same requirements. 先核对操作条件，执行后可回看相同条件。

**Try · 试一试**　`Below` → `falls below`

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-kraken)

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

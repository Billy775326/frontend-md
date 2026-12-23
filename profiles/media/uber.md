# Uber · Confirm a pickup point

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md)

**上车点确认** — 黑白地址栏联动地图与入口，文字选择也能更换上车点。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — A map pin hides the entrance · 地图定位看不出具体入口

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Uber · A map pin hides the entrance](../../docs/gallery/uber-before.png) | ![Uber · East entrance](../../docs/gallery/uber-ui.png) | ![Uber · Gate E](../../docs/gallery/uber-ux.png) |

**Try · 试一试**　`East entrance` → `Gate E`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-media)

<!-- gallery:end -->

## Visual evidence

A black-and-white structure gives location text high priority beside a map.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L401) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L483)

## Proposed interaction

Keep the pickup label and address visible while the pin moves. Provide a searchable text alternative to dragging.

## Trade-off

A pin alone cannot distinguish nearby entrances with the same street address.

## Acceptance case

Select a different entrance by text and verify both marker and summary update before confirmation.

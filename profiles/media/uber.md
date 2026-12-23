# Uber · Confirm a pickup point

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md)

**上车点确认** — 黑白地址栏联动地图与入口，文字选择也能更换上车点。

## Visual evidence

A black-and-white structure gives location text high priority beside a map.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L401) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L483)

## Proposed interaction

Keep the pickup label and address visible while the pin moves. Provide a searchable text alternative to dragging.

## Trade-off

A pin alone cannot distinguish nearby entrances with the same street address.

## Acceptance case

Select a different entrance by text and verify both marker and summary update before confirmation.

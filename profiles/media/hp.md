# HP · Find support for a device

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md)

**设备支持查询** — 蓝色查询入口先确认设备和系统，切换型号时清除旧下载项。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Different models share one list · 下载清单未区分机型

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![HP · Different models share one list](../../docs/gallery/hp-before.png) | ![HP · Studio 14](../../docs/gallery/hp-ui.png) | ![HP · Driver 14B](../../docs/gallery/hp-ux.png) |

**Try · 试一试**　`Studio 14` → `Driver 14B`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-media)

<!-- gallery:end -->

## Visual evidence

White backgrounds and one electric blue signal give a device lookup clear priority.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L418) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L479)

## Proposed interaction

Accept a model name or identifier, then show the matched product and operating system above relevant resources.

## Trade-off

A single generic download list mixes incompatible revisions.

## Acceptance case

Change the matched model and verify stale downloads clear before new ones appear.

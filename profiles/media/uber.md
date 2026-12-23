# Uber · Confirm a pickup point

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md)

**上车点确认** — 黑白地址栏联动地图与入口，文字选择也能更换上车点。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L965) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L175)

[UX.md · 体验设计与取舍](../../ux/media/uber/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L211)

A rider at a station needs a pickup gate identifiable from words as well as the map.

**给参与者的任务**　不依赖地图颜色，为东门接车写一句能找到乘客的说明。换回西门后还能照用吗？

**试走路径**　切到东门，预览接车说明，再切到西门确认路标和地址。

Both images follow **East entrance**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L132)　`East entrance` → `Preview pickup note` → `West entrance`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Uber · DESIGN.md](../../docs/gallery/uber-design.png)](../../docs/gallery/uber-design.png) | [![Uber · DESIGN.md + UX.md](../../docs/gallery/uber-design-ux.png)](../../docs/gallery/uber-design-ux.png) |

**UX.md**　`Preview pickup note` → `West · Bus stop`　·　Undo / 返回　`Return to map`

Offer a textual pickup card keyed to the active gate. Recompute the landmark and direction on entrance change before sharing. 按当前入口生成可读上车说明，切换后同步更新方向、站点和地标。

**Try · 试一试**　`East entrance` → `Gate E`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-uber)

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

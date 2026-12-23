# HP · Find support for a device

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md)

**设备支持查询** — 蓝色查询入口先确认设备和系统，切换型号时清除旧下载项。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L877) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L57)

[Task UX.md · 专属规范](../../ux/media/hp/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L92)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![HP · DESIGN.md](../../docs/gallery/hp-design.png)](../../docs/gallery/hp-design.png) | [![HP · DESIGN.md + UX.md](../../docs/gallery/hp-design-ux.png)](../../docs/gallery/hp-design-ux.png) |

**UX.md**　`Verify package` → `13 → 13A`　·　Undo / 返回　`Close package check`

Tie the package check to model and OS together. Update the package identifier when the model changes so old downloads cannot carry over. 型号与系统共同决定驱动包，换机后复核包名，防止沿用旧下载。

**Try · 试一试**　`Studio 14` → `Driver 14B`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-hp)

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

# Miro · Facilitate a board vote

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md)

**白板投票主持** — 亮黄会话栏显示余票，投票绑定白板对象，移动后票数不变。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L653) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L74)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Miro · DESIGN.md](../../docs/gallery/miro-design.png)](../../docs/gallery/miro-design.png) | [![Miro · DESIGN.md + UX.md](../../docs/gallery/miro-design-ux.png)](../../docs/gallery/miro-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Move idea B` → `now in slot 1`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-miro)

<!-- gallery:end -->

## Visual evidence

Canary yellow stands out naturally from the open white workspace.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L535) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L591)

## Proposed interaction

Pin a session strip with time and remaining votes. Put vote controls on eligible objects with keyboard alternatives.

## Trade-off

A detached ballot of object names loses spatial meaning.

## Acceptance case

Move an object during voting. Its tally follows it and remaining votes stay accurate.

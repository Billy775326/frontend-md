# Raycast · Launch a keyboard command

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md)

**键盘命令启动** — 深色命令面板聚焦搜索，键盘选择与执行对象一致，危险命令单独确认。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L261) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L102)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Raycast · DESIGN.md](../../docs/gallery/raycast-design.png)](../../docs/gallery/raycast-design.png) | [![Raycast · DESIGN.md + UX.md](../../docs/gallery/raycast-design-ux.png)](../../docs/gallery/raycast-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Open calendar` → `Calendar opened`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-raycast)

<!-- gallery:end -->

## Visual evidence

Thin dark frames and compact command cards put the query and results in one small area.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L419) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L478)

## Proposed interaction

Focus search immediately. Show the highlighted action and shortcut together, with a second decision for destructive commands.

## Trade-off

A nested toolbar forces a pointer detour for common commands.

## Acceptance case

Filter, move down twice and press Enter. Only the highlighted command is chosen and Escape returns focus.

# Raycast · Launch a keyboard command

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md)

**键盘命令启动** — 深色命令面板聚焦搜索，键盘选择与执行对象一致，危险命令单独确认。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/raycast/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-raycast) · [Run locally · 离线试用](../../examples/gallery/README.md)

A keyboard user searching for cal wants to disambiguate a utility from a calendar before launch.

**Same action · 同一步操作**　`Open calendar` → `Calendar opened`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Raycast · DESIGN.md](../../docs/gallery/raycast-design.png)](../../docs/gallery/raycast-design.png) | [![Raycast · DESIGN.md + UX.md](../../docs/gallery/raycast-design-ux.png)](../../docs/gallery/raycast-design-ux.png) |

Resolve the ambiguous query before running a command. Let the calculator preview replace the calendar result without opening either application. 搜索结果可直接切换到计算器预览，回到日历后再执行，避免误开应用。

### Try it · 试一试

**给参与者的任务**　输入 cal 后想先算一个数，再去日历看安排。哪些动作真的打开了应用？

**试走路径**　预览计算器，返回候选，打开日历，再回到原搜索。

`Preview calculator` → `Back to matches` → `Open calendar` → `Return to commands`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview calculator` → `Calculator · Local`　·　Undo / 返回　`Back to matches`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 02. Navigation](../../UX.md#02-navigation)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L261) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L102) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L127) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L87)

</details>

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

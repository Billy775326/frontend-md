# Raycast · Quick actions

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md) · [Launcher styles](../../../examples/gallery/raycast.css) · [Keyboard rules](UX.md)

Use a continuous #07080a canvas and three diagonal strokes fading from #ff5757 to #a1131a behind the heading. The launcher sits in front of them on #101111. Keep its width at or below 736 px. Use Inter with ss03 when available and system sans-serif offline. The command window remains in the same place for a query, preview or launch.

连续的近黑画布上，标题后方是三条由亮红渐变至深红的斜线。命令窗口使用 #101111，最宽 736 像素。优先使用带 ss03 字形的 Inter，离线时回退系统无衬线字体。搜索、预览与执行结果沿用同一窗口位置。

## Palette states · 命令面板状态

| Element | Appearance |
| --- | --- |
| Search | Use a 20 px query with a leading search symbol and a trailing clear button. A blue bottom rule indicates focus within the row. Show an instruction in the empty results area. |
| Options | Pair Calendar with a blue calendar, Calculator with a yellow keypad and shortcut removal with a red bin. Label the type separately. A light edge and raised fill mark the current option. Hover alone has a lighter tint and no edge. |
| Action | Place a compact Enter keycap beside a white pill naming the current command. Keep the preview button dark. Show command context on its own line above the actions in the enhanced view. |
| Preview | In the enhanced view use the “Calculator · Local” heading, an editable expression and a yellow result or correction. Pair “Preview only” with the launch state. |
| Launched | Use a past-tense heading and a blue appointment row or the editable calculator. In the enhanced view keep query, launch count and last application together. |
| Confirmation | Center a dark dialog over a dimmed palette. Name the shortcut in the title. Use a neutral cancel control and red-tinted removal action. After removal place the undo control beside the result below the panel. |
| Command details | Use the gallery reference view or, in standalone files, a dark dialog with three notes and a white return action. |

搜索行使用 20 像素输入文字，焦点在行内时底边变蓝。空结果显示恢复提示。日历、计算器和移除快捷方式分别使用蓝色日历、黄色键盘、红色垃圾桶图标，并列出命令类型。选中行使用亮色侧线与提亮背景，悬停只改变底色。

白色胶囊按钮显示当前动作，旁边保留回车键帽。预览按钮使用深色。计算器预览显示本地标识和黄色结果或纠错文字。已执行状态用明确的标题和预约行或计算器内容，增强版同时展示查询、启动次数和最近应用。移除确认框列出具体快捷方式，中性取消与红色移除分开，撤销入口紧邻操作结果。

## Focus and width · 焦点与宽度

Buttons are at least 44 px tall. Use a 2 px blue focus outline offset by 3 px on controls outside the search row. Press darkens the neutral action. Keep the confirmation focus ring visible against the backdrop. At 680 px and below move the option type under its name, drop the workspace label and wrap the action row. Keep the launch label and Enter keycap together.

按钮高度至少 44 像素。搜索行外的焦点使用外移 3 像素的 2 像素蓝色描边。按下中性操作时加深底色，确认框内焦点保持清晰。宽度不超过 680 像素时命令类型移到名称下方，隐藏工作区文字，操作行可换行。启动文案和回车键帽保持相邻。

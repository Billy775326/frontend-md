# Gemini · Bike-share briefing

[Upstream visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md) · [Interaction rules](UX.md) · [Local styles](../../../examples/gallery/gemini.css) · [Browser checks](../../../tests/gemini.mjs)

This supplement describes the local briefing example. Both versions keep the white navigation rail, warm background, blue glow and floating composer. The menu, attachment states and source coverage below are project decisions.

本页记录简报示例的视觉补充。两版沿用白色导航栏、暖色背景、蓝色光晕与悬浮输入区。以下菜单、附件状态和来源范围由本项目定义。

## Answer format · 回答格式

| State | Visible cue |
| --- | --- |
| Closed | The current label and downward chevron share a pill next to Send. Reserve 88 px for the trigger, or 76 px in the narrow layout. |
| Expanded | The chevron points up on a pale blue pill. Show a white, shadowed menu with a 24 px radius, 8 px padding and a nominal width of 252 px. Keep 8 px clear of the viewport edges and the trigger. Allow placement above or below, with internal scrolling when needed. |
| Options | Give each row at least 60 px of height. Pair a paragraph or list icon with a label and a smaller description. Reserve the same trailing space in both rows for the checkmark. |
| Selected | Use a blue checkmark and `#e6f1ff` fill. The unselected row has no checkmark. |
| Hover | Use `#f2f4f7` for a plain row and `#dcecff` for the selected row. |
| Keyboard focus | Draw a 2 px inset blue outline around the focused row. With Bullets selected and Brief focused, both the checkmark on Bullets and the outline on Brief must be visible. |

收起时保留当前格式和向下箭头。展开时箭头向上，菜单与视口边缘和按钮之间留出间距。选中项用勾号和浅蓝底表示，悬停只改变底色，键盘焦点用独立描边表示。空间不足时允许向上展开和内部滚动。

## Other controls · 其他控件

| Surface | Visible states |
| --- | --- |
| Navigation | At full width the rail is 288 px wide and the current chat has a neutral fill. The compact rail is 72 px wide with the toggle in the same place. At container widths up to 1000 px, show the menu button in the header and a full-height white drawer over a dimmed backdrop when open. |
| Composer | The white surface has a soft shadow and a 34 px radius, reduced to 28 px at 600 px and below. Show the placeholder when empty. Text focus adds a blue outline to the whole composer. Icon buttons have 44 px targets. General buttons use a neutral hover fill and a blue keyboard outline. |
| Attachments | Ready files have neutral chips and a text status. A failed file has pale coral fill, dark red text and an explicit failure label. Show progress on the transferring file. Keep removal separate from preview and retry. Narrow chips take a full row. |
| Send and recovery | Send has a blue circular background with a dark arrow. Disabled Send has a gray background and muted arrow, including on hover. Put the reason or undo action below the composer. The source check expands into a light inset panel. |
| Previews and answers | File previews use a white rounded dialog with a dimmed backdrop. The report-only answer names the missing data. The combined answer includes both source names. In the UX version the chart also shows values in text. |

收起侧栏后保留原位入口，窄屏展开为带遮罩的抽屉。输入焦点描边包住整个输入区。附件分别展示就绪、失败或进度，窄屏每行一个。发送按钮禁用时保持灰色，原因和撤销入口在输入区下方。文件预览使用白色圆角弹窗，回答按实际引用的材料展示来源。

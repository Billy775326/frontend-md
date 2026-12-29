# Todoist · Quick capture

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md) · [Styles](../../../examples/gallery/todoist.css) · [Interaction rules](UX.md)

Use a warm white canvas and a single red action with a peach lower edge. Center the content within 1088 px. Set the title in semibold Graphik with Arial fallback. Keep the editor white, the saved list peach and the preview pale yellow. Both editions use the same task and project.

暖白画布上只保留一个红色主操作，底部带桃色边缘。内容居中，最大宽度 1088 px。标题用半粗 Graphik，缺少时回退至 Arial。白色编辑区、浅桃色任务列表和淡黄色预览区分别承载不同内容，两版沿用相同任务和项目。

| Surface | Visible states |
| --- | --- |
| Title | Keep the label above the field, with muted placeholder and help below. Hover darkens the border. Use a blue keyboard ring for fields, checkboxes and buttons. Wrap long text and preserve line breaks. |
| Suggestion | A sage chip contains the candidate date, ambiguity prompt or unscheduled status. Give the selected weekday and open preview control a green tint and bottom stroke. In preview, separate the title from the due date and reminder. |
| Actions | Use bold 19 px white text on #e34432 with 15 px corners and a peach lip. Darken on hover and shorten the lip on press. Secondary buttons use a gray border, hover wash and inset press. Disabled actions lose the lip and turn gray. |
| Saved list | Show an empty message or labeled checkboxes. Completed rows carry a tick, strike and written status. Place the undo explanation directly below the control. Standalone details use a rounded peach dialog over a dim backdrop. |
| Narrow widths | At 800 px stack editor and list. At 440 px widen Add task to the available width. Keep the optional preview and date controls above it. |

| 区域 | 视觉状态 |
| --- | --- |
| 标题 | 输入框上方保留标签，占位和下方提示用灰字。悬停加深边框。输入框、复选框和按钮聚焦时用蓝色外环。长文本折行并保留换行。 |
| 日期建议 | 浅绿标签显示候选日期、歧义提示或未安排状态。选中的星期和已展开预览的按钮用浅绿底与底线。预览中将标题、截止日期和提醒分行。 |
| 操作 | 主操作用 #e34432 底、19 px 粗白字、15 px 圆角和桃色底边。悬停加深，按下缩短底边。次操作用灰色描边，悬停加底色，按下用内描边。禁用时去掉立体底边并置灰。 |
| 已保存列表 | 空态显示提示，有内容时使用带标题的复选框。完成项用勾选、删除线和状态文字。撤销说明紧靠按钮下方。独立页详情使用桃色圆角弹窗和暗色遮罩。 |
| 窄屏 | 800 px 及以下先编辑后列表。440 px 及以下添加按钮占满可用宽度，预览和日期操作位于其上。 |

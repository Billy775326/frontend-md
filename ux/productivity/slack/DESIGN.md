# Slack · Channel threads

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md) · [Styles](../../../examples/gallery/slack.css) · [Interaction rules](UX.md)

Anchor the room with an aubergine header and thread list on a cream-to-lavender background. Pair a humanist display face with a utility sans-serif in the white conversation area. Use the same title, author initials, parent message and composer in both editions.

用深紫页头和讨论串列表围合白色对话区，外层背景由奶油色渐变至浅紫。标题采用人文风格展示字体，对话区用易读的无衬线字。两版保留相同的标题、作者首字母、原消息和回复框。

| Surface | Visible states |
| --- | --- |
| Threads | Unselected titles are white over #4a154b with pale metadata. Mark the active thread with a lavender fill, dark title and underline. Show author and reply count on the next line. |
| Reply | A 16 px text area sits under a persistent author label. Give the empty prompt muted ink, hover a dark purple edge and keyboard focus a 3 px blue outline. Keep success, empty and failure messages in the status line. |
| Audience | Use a filled aubergine pill for the current send action. The outlined preview button takes a lavender fill when open. Separate the quoted text, named audience and confirmation within a pale inset. Keep line breaks and wrap long strings. Posted replies show the destination in blue text. |
| Controls | Use 44 px minimum height. Hover adds an outer ring, press deepens purple, and disabled actions turn gray. Use pale focus outlines on dark surfaces, blue elsewhere. Standalone channel details use a white rounded dialog over a dim backdrop. |
| Narrow widths | At 820 px move the thread list above the message. At 510 px tighten padding and avatar size. Preserve author names, text labels and wrapping actions. |

| 区域 | 视觉状态 |
| --- | --- |
| 讨论串 | 未选中时用 #4a154b 底白字和浅色辅助文字。当前项用浅紫底、深色标题与下划线，下一行显示作者和回复数。 |
| 回复框 | 16 px 输入文字上方保留作者标签。空白提示用灰字，悬停时边框变深紫，键盘焦点用 3 px 蓝色轮廓。成功、空白和失败提示共用状态行。 |
| 分享范围 | 当前发送操作用深紫实心胶囊按钮。预览按钮从描边切换为浅紫填充。浅色内嵌区依次呈现原文、接收成员和确认操作。保留换行，长字符串折行。发送后用蓝色文字注明去向。 |
| 控件 | 高度至少 44 px。悬停加外环，按下加深紫色，禁用变灰。深色区用浅色焦点环，其余用蓝色。独立页频道详情用白色圆角弹窗和暗色遮罩。 |
| 窄屏 | 820 px 及以下讨论串列表移到原消息上方。510 px 及以下缩减内边距和头像尺寸，保留作者、文字标签和可换行的操作。 |

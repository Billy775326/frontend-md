# Sentry · Error triage

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md) · [Styles](../../../examples/gallery/sentry.css) · [Interaction rules](UX.md)

Use #1f1633 midnight violet behind a white issue list. Pair heavy display text and Rubik with Monaco for stack frames, with offline system fallbacks. Keep the lime sticker outside the data grid.

白色问题列表置于 #1f1633 午夜紫背景。粗标题配合 Rubik 正文，堆栈使用 Monaco，离线可回退到系统字体。青柠色贴纸放在数据区域外。

| Surface | Visual treatment |
| --- | --- |
| Issue rows | Align event and user counts in separate columns. A selected row has a violet fill, lime left edge, white text and pale ID. Unselected IDs use dark violet. Counts stay visible above slim column bars. |
| Actions | Dark controls on white and white controls on dark have a 44px minimum height. Hover adds violet contrast. Press uses pale gray. Focus rings are dark violet on white and blue on dark. An open comparison has a lime underline. |
| Comparison and stack | Lavender and lime panels label the two leaders. Use pink status text and white code on near black. A historical stack has an explicit label. Event choices occupy the stack area after a split. |
| Narrow view | At 680px and below compact the three columns, stack the summaries and wrap stack frames. Keep event identifiers visible. Standalone tracking notes use a violet dialog. |

| 区域 | 视觉表现 |
| --- | --- |
| 问题行 | 事件次数和用户人数独立对齐。选中行使用紫底、青柠色左边线、白字和浅色编号。其余编号用深紫色。列内条形上方保留数值。 |
| 操作 | 白底深色按钮与深底白色按钮至少 44px 高。悬停加深紫色对比，按下变浅灰。白底用深紫焦点框，深底用蓝框。比较展开时显示青柠色下划线。 |
| 比较与堆栈 | 淡紫与浅青柠色区域分别标出两项首位。近黑底上使用粉色状态与白色代码。历史堆栈写明状态。拆组后在堆栈区显示事件选项。 |
| 窄屏 | 宽度不超过 680px 时压缩三列，摘要纵向排列，代码折行并保留事件编号。独立文件中统计说明用紫色弹窗。 |

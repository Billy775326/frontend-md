# Linear · Monitoring tasks

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md) · [Styles](../../../examples/gallery/journeys/styles.css) · [Interaction rules](UX.md)

Use the near-black #010102 canvas and charcoal list and inspector surfaces. Prefer Linear Display, then SF Pro Display and Arial. Keep a restrained lavender accent for the active record, progress rail, focus and review action. Show the task ID even when the names differ.

近黑色 #010102 画布上分别用炭灰色呈现列表与详情。首选 Linear Display，回退至 SF Pro Display 与 Arial。淡紫色仅强调当前记录、进度、焦点与审阅操作。即使名称不同也显示任务编号。

| Surface | Visual treatment |
| --- | --- |
| Task list | Each row shows title, number, model and run status, then a separate review line. A lavender leading edge and darker tinted fill indicate selection. Keep failures beside the affected ID. |
| Inspector | A thin border separates the plan. Pair segmented progress with completed and total counts. Set the question as a quotation. An expanded plan has a charcoal inset for the remaining count and next question. |
| Actions | Use a lavender primary action and charcoal secondary controls. Hover lightens the primary and press darkens it. Give keyboard focus a light inner outline. Selected filters and armed failures use a tinted surface with text. Save errors use pale red beside Retry. |
| Empty and narrow layouts | An empty result replaces the inspector with a short reason and Clear filter. Below or at 700px the list precedes the plan. Allow all labels to wrap and keep buttons at least 44px high. |

| 区域 | 视觉表现 |
| --- | --- |
| 列表 | 每行显示名称、编号、模型和运行状态，另起一行显示审阅状态。选中行用淡紫色前沿和深紫灰底。失败标记紧邻对应记录。 |
| 详情 | 细边线分隔计划区。分段进度条配完成数和总数。问题用引用格式，展开后深灰内嵌区域显示剩余题数与下一题。 |
| 操作 | 淡紫色主按钮配炭灰色次操作，主按钮悬停变亮、按下变暗。键盘焦点用浅色内轮廓。选中筛选条件和模拟失败状态用带色底与文字表示。保存错误用浅红色，紧邻重试。 |
| 空结果与窄屏 | 无结果时详情让位于简短原因和清除筛选。宽度不超过 700px 时列表在前，计划在后。文字允许换行，按钮至少高 44px。 |

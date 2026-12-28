# HashiCorp · Infrastructure plan

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md) · [Styles](../../../examples/gallery/hashicorp.css) · [Interaction rules](UX.md)

Keep the page black with charcoal comparison rows and a Terraform purple heading band. Use hashicorpSans with an Arial fallback. Set resource names and the change breakdown in monospace. Keep the product color on the tool identity. Pair each operation with a sign and a verb.

黑色页面使用炭灰对照行和 Terraform 紫色标题区。正文使用 hashicorpSans，回退 Arial，资源名与增改删统计使用等宽字体。产品色用于工具标识，各类操作均配合符号和动词。

## Review states · 审核状态

| Surface | Treatment |
| --- | --- |
| Workspace | Use a white inset underline for the selected environment. Keep its name, plan number and deletion count together in the black summary. |
| Filter | Show the filtered count separately from full totals. Keep the next filter action charcoal. Use an empty message when the removal count is zero. |
| Changes | Align operation, resource, current and planned values on a single row. Pair mint with + Add, white with ~ Edit and soft red with − Delete. Explicitly mark absent resources. |
| Review | Use a white action for removal review, darken it on hover and press, and mute it for a plan with no deletion. The open panel has a cream edge. Separate the local mark from the application status. |
| Expired | Replace the table with a single warning and a white regeneration action. Workspace details opens a dark dialog with a dim backdrop or the gallery reader. |

| 区域 | 表现 |
| --- | --- |
| 工作区 | 当前环境按钮带白色内下划线。黑色摘要区同时显示环境名、计划编号与删除数。 |
| 筛选 | 当前范围计数与全量统计分开，切换筛选的按钮为炭灰色。删除数为零时显示空结果说明。 |
| 变更 | 每行对齐操作、资源名、当前值和计划值。添加用薄荷色加号，修改用白色波浪线，删除用淡红色减号，文字注明动作及资源不存在的情况。 |
| 审核 | 白色审核按钮悬停、按下时加深，无删除项时变暗。展开区以浅黄色边线标示，本地审核标记与执行状态分别呈现。 |
| 失效 | 使用一条说明与白色重新生成按钮替代旧表格。工作区说明使用带遮罩的暗色弹窗或图库阅读页。 |

Use 44 px targets, charcoal controls that lighten on hover and press, 8 px corners and blue keyboard outlines. At 660 px and below, repeat Current and Planned in each row. At 430 px and below, stack filter and review controls. Let the summary scroll in short windows.

控件至少 44 像素高，炭灰按钮悬停和按下逐渐提亮，圆角 8 像素，键盘焦点使用蓝色外框。容器不超过 660 像素时逐行标明当前与计划值，不超过 430 像素时筛选与审核纵排。低高度窗口取消摘要吸顶。

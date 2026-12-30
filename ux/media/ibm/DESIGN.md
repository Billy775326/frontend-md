# IBM · Monitoring tasks

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md) · [Table styles](../../../examples/gallery/journeys/styles.css) · [Local states](../../../examples/gallery/ibm.css) · [Interaction rules](UX.md)

Use IBM Plex Sans with Arial fallback, a light display heading, square controls, charcoal header and gray horizontal tiers. The table and refresh states are local proposals for the monitoring example.

使用 IBM Plex Sans，后备字体为 Arial。大标题采用细字重，控件直角，页眉炭黑，灰色横向分层。表格与刷新状态是监测案例的本地设计方案。

| Surface | Visible states |
| --- | --- |
| Runs | Use four aligned columns and tabular numerals. Blue task names identify row entries. A pale blue fill and inset edge identify the selected task. Below and at 700 px use a two-column layout with the last run labeled in each row. |
| Count switch | Underline the active remaining view. The blue segments in each row represent the displayed count. In detail the bar always sits under the completed fraction. Keep the running or complete label visible. |
| Refresh | Pair a UTC timestamp with a square #0f62fe action. Mark failure with a red rule, last known time and retry label. A separate simulation control has a check mark and dark fill when armed. |
| Filter and rename | Use gray fields with a bottom rule. Mark a rejected draft with a red inset edge and error text. Give locked controls a muted gray fill. Keep long names wrapped inside their row and detail. |
| Input | Use 44 px minimum targets. Underline on hover, fill deep blue on press and outline keyboard focus in blue or white on charcoal. The offline plan uses a white dialog over a charcoal scrim. |

| 区域 | 视觉状态 |
| --- | --- |
| 批次 | 四列对齐，数字等宽。蓝色任务名是行入口。选中行用浅蓝底和内侧色条标记。宽度不超过 700 像素时改为两列，每行标明最近运行时间。 |
| 计数切换 | 剩余量视图的开关带下划线。行内蓝色分段表示当前显示的数量。详情的分段条始终位于完成比例下方。保留运行中或已完成文字。 |
| 刷新 | UTC 时间旁使用 #0f62fe 直角按钮。刷新失败时显示红色竖线、最后成功时间和重试文字。独立模拟开关开启时为深底并显示勾号。 |
| 筛选和改名 | 灰底输入框带底线。无效草稿带红色内边和错误说明。锁定的操作为灰底。长名称在表格和详情内换行。 |
| 输入 | 点击目标至少高 44 像素。悬停显示下划线，按下为深蓝底。键盘焦点用蓝色描边，炭黑底上改为白色。离线计划使用白色弹窗和深灰遮罩。 |

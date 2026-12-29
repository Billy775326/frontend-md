# Ramp · Receipt queue

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md) · [Styles](../../../examples/gallery/ramp.css) · [Interaction rules](UX.md)

Use regular-weight Lausanne with Arial fallback on a warm stone #f4f2f0 canvas. Separate white expense rows with 16 px gutters. Keep the total level with the heading, and reserve acid lime #e4f222 for the single action on the affected file.

暖石色 #f4f2f0 背景配常规字重 Lausanne，缺少字体时回退到 Arial。白色费用行之间留出 16 px。总额和标题底部对齐，亮黄绿 #e4f222 只用于受影响文件的当前主要操作。

| Surface | Visible states |
| --- | --- |
| Expense | Group the ID, amount and vendor, then the paper icon, underlined filename and attempt count. A white dialog with a dashed total rule holds the receipt details. |
| Upload | Pair Failed, Paused, Unconfirmed or Attached with a sentence. Give paused uploads a charcoal progress bar and numeric percentage. Retry, Resume and Check use the same lime rectangle. Completed records have no retry button. |
| Queue | The charcoal filter changes to a white outlined return button. Empty results use a white panel with the expense ID and filename. A charcoal summary in the full list separates the hotel outcome from the original train attachment. |
| Controls | Muted borders distinguish secondary buttons. Add a gray edge on hover, darken on press and add an offset black ring on focus. Show a check for the pause option and a muted disabled state during an unresolved transfer. |
| Narrow widths | At 980 px arrange each expense in two columns. At 640 px stack charge, file, status and actions. Separate the file with hairlines, keep the ID intact and use full-width transfer actions. |

| 区域 | 视觉状态 |
| --- | --- |
| 费用 | 先排编号、金额与商户，再排纸张图标、带下划线的文件名及尝试次数。白色详情弹窗用虚线分隔总额。 |
| 上传 | 失败、暂停、未确认、已附上分别配文字说明。暂停时显示炭黑进度条和百分比。重试、继续和核查共用亮黄绿矩形按钮。完成行不显示重试。 |
| 列表 | 炭黑筛选按钮切换为白底描边返回按钮。空结果使用白色面板并列出费用号和文件名。完整列表的炭黑摘要分别说明酒店处理结果和火车票原附件。 |
| 控件 | 次要按钮采用浅色边框。悬停时显示灰色边缘，按下时加深，聚焦时加黑色外环。暂停选项使用勾号，传输未决时以禁用色显示。 |
| 窄屏 | 980 px 及以下费用行改成两列。640 px 及以下按费用、文件、状态和操作排列。文件上下用细线分隔，编号保持完整，传输按钮占满行宽。 |

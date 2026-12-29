# SAP · Purchase approval

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md) · [Styles](../../../examples/gallery/sap.css) · [Interaction rules](UX.md)

The inbox uses a flat white canvas, 60 px pale gray header, thin dividers and a blue active rail. Keep the requester and purchase number together. Show quantities, totals and the applicable limit in the same gray band with tabular numerals. Use 72 Brand Variable when available with an Arial fallback. The control states below are local proposals.

收件箱采用平整白底、60 px 浅灰页头、细分隔线与蓝色当前栏目线。申请方紧邻采购单号，数量、总价和适用额度共用灰色信息带，数字等宽。优先使用 72 Brand Variable，缺少时回退到 Arial。以下控件状态为本例设计。

| Surface | Visible states |
| --- | --- |
| Request queue | Each request shows reference, team, amount and status. Selection adds a pale blue fill and blue bottom stroke. Keep processed requests readable with the recorded outcome. |
| Review | The 36 px title sits above a 22 px request heading. Give the reviewer and gap a pale blue band. Place the expanded formula under a hairline and the updated quote or permission notice against a blue left edge. |
| Actions | Use white labels on #0057d2 for the current action. Secondary actions and the closed calculator use a blue border. Expanded controls use a blue underline. Unavailable decisions have a gray fill and muted ink. |
| Input and details | Use 8 px corners and at least 44 px height. Hover adds an inset edge and press deepens the fill. The keyboard outline is navy with a 3 px offset on controls and the review heading. The standalone details dialog has a thin border over a dim backdrop. |
| Narrow widths | At 780 px place requests in a vertical queue and monetary details in two columns. At 520 px put status below each request and wrap actions and calculations. |

| 区域 | 视觉状态 |
| --- | --- |
| 申请队列 | 每项显示单号、团队、金额和状态。选中项用浅蓝底和蓝色底线。已处理的申请保留清晰的处理结果。 |
| 复核 | 36 px 页标题下是 22 px 申请标题。复核人和差额使用浅蓝信息带。展开后算式置于细线下，最新报价或授权提示用蓝色左边线。 |
| 操作 | 主操作用 #0057d2 底白字，次操作和收起的计算按钮用蓝色描边。展开时加蓝色底线。不可用的决定按钮用灰底和较浅的文字。 |
| 输入和详情 | 控件采用 8 px 圆角，高度至少 44 px。悬停出现内描边，按下加深底色。键盘聚焦控件和复核标题时用外偏 3 px 的深蓝轮廓。独立页详情弹窗使用细边框和暗色遮罩。 |
| 窄屏 | 780 px 及以下申请纵排，金额信息分成两列。520 px 及以下各申请的状态另起一行，操作和算式允许换行。 |

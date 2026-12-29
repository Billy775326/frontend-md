# Mercury · Invoice review

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md) · [Styles](../../../examples/gallery/mercury.css) · [Interaction rules](UX.md)

Use a 72 px ink-violet masthead on a near-white canvas. Pair a lavender document well with a white field list in a centered 1100 px spread. The invoice has its own black-on-paper hierarchy. Set the page heading in arcadiaDisplay at weight 480, with arcadia for controls and Arial fallbacks. Use a monospaced face for the reference.

近白底配 72 px 深墨紫导航。1100 px 居中区域并排放置淡紫色原件区和白色识别字段区。发票内部使用独立的纸面黑字层次。标题采用 480 字重的 arcadiaDisplay，控件用 arcadia，缺少字体时回退到 Arial。编号使用等宽字体。

| Surface | Visible states |
| --- | --- |
| Source | The sheet has a light shadow and a read-only caption. An indigo outline marks a whole field or a single character on the sheet, separate from its printed text. |
| Field list | Align the values on the right across fine horizontal rules. In the UX edition use a plus for a closed row, a minus and lavender tint for an open one. The inset beneath the row contains the enlarged line and source label. |
| Magnification | A pale indigo pill labels the current action. Two lavender cells hold equally sized white windows. Keep Scan and Extracted above the characters, with the same type scale and baseline. |
| Correction | Enclose the editable character, fixed suffix and indigo action in one capsule. Outline an invalid entry in red and print the reason below. A failed save retains the input with a retry label. Success shows the matched reference and an Undo pill. |
| Other controls | Use a translucent outlined pill on the dark masthead. The standalone notes dialog has a pale surface and dim backdrop. Hover adds a periwinkle inside edge, press darkens the surface and focus adds an outer ring. The failure checkbox shows a tick when armed. |
| Narrow widths | Reduce padding at 940 px. At 780 px stack fields before the full sheet and keep each source inset below its row. At 420 px place the action below the replacement and keep the two glyphs side by side. |

| 区域 | 视觉状态 |
| --- | --- |
| 原件 | 纸面有浅阴影和只读说明。靛蓝色框标示完整字段或单个字符，与印刷文字分层。 |
| 字段 | 细线分行，值靠右对齐。体验版收起时显示加号，展开后改为减号和淡紫色底。行下方显示放大的原件片段和来源。 |
| 放大 | 浅靛蓝胶囊按钮标明当前操作。两个淡紫色区域内使用同尺寸的白色窗口。原件、识别值标在字符上方，字号和基线一致。 |
| 更正 | 可编辑的首字符、固定后缀和靛蓝色操作按钮组成胶囊。无效输入框标红，下方写出原因。保存失败时保留输入，按钮显示重试。成功后显示匹配结果和撤销按钮。 |
| 其他控件 | 深色导航配半透明描边按钮。独立页备注弹窗用浅色表面和暗色遮罩。悬停时有浅蓝紫内框，按下时表面加深，聚焦时出现外环。模拟失败复选框选中时有勾。 |
| 窄屏 | 940 px 及以下减小内边距。780 px 及以下先排字段，再排完整原件，原文片段紧跟相应字段。420 px 及以下操作按钮独占下一行，两个字符仍并排。 |

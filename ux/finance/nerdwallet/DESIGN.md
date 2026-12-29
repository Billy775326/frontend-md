# NerdWallet · Compare plan costs

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md) · [Styles](../../../examples/gallery/nerdwallet.css) · [Interaction rules](UX.md)

Use a white navigation bar over a forest-to-green editorial band. Keep the title bold in Gotham with Arial fallback. Place the assumptions on pale mint #effcf8. Use a white cost table with a dark green top rule, thin gray dividers and aligned tabular numbers. Keep the surface flat.

白色导航下方使用深绿渐变标题区。标题采用粗体 Gotham，缺少字体时回退到 Arial。共同条件用薄荷浅底 #effcf8。费用表用白底、深绿顶线和灰色细分隔线，数字等宽对齐，各区保持平面感。

| Surface | Visible states |
| --- | --- |
| Shared assumptions | Use near-square outlined buttons for available choices. A solid green background and white type distinguish the active term and team size. A tick marks the one-time export. |
| Plans | Label the monthly charge, export fee and total separately. Emphasize each period total in green. A missing base rate has written Missing rate and Unavailable states, with the known charges still visible. |
| Details | Show a white outlined button when collapsed and a forest button when expanded. Keep the breakdown on a pale mint row directly below the plan. |
| Difference | The lime strip pairs the period and seats with the lower cost, tie or unavailable message. Expanded arithmetic has three white cells and a dark green net cell. Missing data leaves a recovery sentence in place of this grid. |
| Controls | Hover has a lime inner rim, press darkens the control and focus has an independent blue outline. Give the standalone assumptions dialog a mint surface and a solid close action over a dim backdrop. |
| Narrow widths | At 960 px put plan name and action above the values, with arithmetic in two columns. At 620 px stack the rows and math cells. Keep both the field labels and units visible and targets at least 46 px high. |

| 区域 | 视觉状态 |
| --- | --- |
| 共同条件 | 周期与人数使用接近直角的描边按钮，选中项为实绿底白字。一次性导出用勾选标记。 |
| 方案 | 月费、导出费和总额分别标注。周期总额用绿色强调。缺少基础费率时分别写明缺价和总额不可用，已知项目保持可见。 |
| 明细 | 收起时使用白底描边按钮，展开时使用深绿实色按钮，薄荷色明细行紧跟对应方案。 |
| 差额 | 黄绿色条带显示周期、人数与费用更低的方案、同价或不可比较提示。展开后前三项白底，净差额深绿底。缺价时在算式位置显示恢复说明。 |
| 控件 | 悬停时显示黄绿内框，按下加深，聚焦时加蓝色外环。独立页假设说明弹窗使用薄荷色底和实色关闭按钮，背景压暗。 |
| 窄屏 | 960 px 及以下，方案名与操作位于数值上方，算式排成两列。620 px 及以下，方案行与算式纵向排列，保留字段名和单位，点击区至少 46 px 高。 |

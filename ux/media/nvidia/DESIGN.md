# NVIDIA · Viewport performance

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md) · [Styles](../../../examples/gallery/nvidia.css) · [Interaction rules](UX.md)

Use a black chapter heading, an original #76b900 wireframe terrain and a white measurement surface. Keep the large sans heading tight, controls square with 2 px corners and numeric labels tabular. Use Arial when NVIDIA Sans is unavailable.

黑底标题区配原创 #76b900 地形线框，下方为白底测量区。大号无衬线标题收紧字距，控件仅留 2 像素圆角，数字等宽。缺少 NVIDIA Sans 时使用 Arial。

| Surface | Visible states |
| --- | --- |
| Results | Align bars to the same 0–100 fps scale. Put numbers outside the bars. Keep resolution, detail and precision under each workstation name. |
| Unmatched runs | In UX separate the two readings with a thin gray rule and emphasize the test conditions. Use explicit text for missing data. Give the paused verdict and its reasons a pale gray field. |
| Actions | Outline setup changes in green. Fill calculation and alignment actions green with black text. Use black for an active request, gray for unavailable calculation. |
| Input and layout | Use targets at least 44 px high, hover underline, #5a8d00 pressed fill and black keyboard focus. Give the offline setup a white dialog and dark scrim. At 770 px and below stack the terrain and split readings. At 500 px and below make condition buttons full width. |

| 区域 | 视觉状态 |
| --- | --- |
| 结果 | 性能条共用 0 至 100 fps 刻度，数值置于条外。每台工作站名称下保留分辨率、画质和精度。 |
| 条件不一致 | UX 版用灰色细线隔开两份读数，突出测试条件。缺测项直接用文字说明。浅灰区域显示暂停原因。 |
| 操作 | 条件按钮绿边，计算与对齐按钮绿底黑字。已开启的计算请求为黑底，不可计算时置灰。 |
| 输入与布局 | 点击目标至少高 44 像素。悬停有下划线，按下为 #5a8d00，键盘焦点为黑色描边。离线设置说明为白色弹窗和深色遮罩。宽度不超过 770 像素时地形和分组读数改为纵排，500 像素及以下条件按钮占满行宽。 |

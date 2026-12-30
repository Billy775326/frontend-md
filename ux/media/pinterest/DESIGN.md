# Pinterest · Weekend inspiration

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md) · [Styles](../../../examples/gallery/pinterest.css) · [Interaction rules](UX.md)

Use a warm white masthead, Pin Sans with Arial fallback and a tight, bold display title. The six original coastal images come from one generated contact sheet. A 16 px crop frames each picture. Preserve portrait, square and landscape formats.

暖白页眉搭配紧凑粗标题，使用 Pin Sans，后备字体为 Arial。六张海岸图来自为案例生成的同一张拼图。每张图有 16 像素圆角，保留竖幅、方形和横幅构图。

| Surface | Visible states |
| --- | --- |
| Discovery | Give each image an always-visible title and red #e60023 save pill. Show saved membership with a dark undo pill and a named confirmation. Use a local red error and separate recovery actions. |
| Destination | Use a gray board selector. Show all board counts in a white dialog. Mark the current board with dark fill. Keep the simulation checkbox and its checked mark visible. |
| Preview | A dark active toggle sits above the warm gray board strip. Show pin count and image chips or a text absence. Display the full square photo in a white dialog over a dark scrim. |
| Input and reflow | Use a minimum height of 44 px. Underline actions or dim photographs on hover. Darken the pressed red to #cc001f. Outline focus in blue over white. At 830 px switch from three columns to two. At 540 px stack each title and save pill. |

| 区域 | 视觉状态 |
| --- | --- |
| 发现 | 图片下始终显示标题和 #e60023 红色收藏按钮。已保存时显示深色撤销按钮和目标画板名。失败时就地显示红色说明和恢复操作。 |
| 目标画板 | 灰色按钮打开白色选择弹窗。列出各画板数量，当前画板用深色底。模拟开关显示复选框及勾选状态。 |
| 预览 | 展开按钮为深色，浅灰预览带显示数量、图片缩略入口或缺失说明。完整方图在白色弹窗中展示，背后加深色遮罩。 |
| 输入与重排 | 最小高度 44 像素。悬停时按钮文字加下划线或图片变暗。红色按钮按下时变为 #cc001f。焦点用白底蓝色外圈。宽度不超过 830 像素时从三列变两列，540 像素及以下标题与收藏按钮纵排。 |

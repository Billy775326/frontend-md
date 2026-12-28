# Tailwind CSS · Responsive grid

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md) · [Playground styles](../../../examples/gallery/tailwindcss.css) · [Measurement behavior](UX.md)

Frame the sheet with hatched gutters and fine drafting lines. Use tightly tracked Inter or Arial for the headline, IBM Plex Mono or monospace for dimensions and utilities. Set the sky label against white and the pink rule status against dark slate. Keep the three sample metrics in the same order at every width.

白色图纸边缘带斜线留白，标题背景使用细网格。大标题优先使用紧排的 Inter，回退 Arial。尺寸和类名使用 IBM Plex Mono 或等宽字体。白底配天蓝标签，深色代码窗配粉色规则提示。三项用量指标始终保持原顺序。

## Control states · 控件状态

| Surface | Appearance |
| --- | --- |
| Header | A black pill opens Style rules. The standalone dialog has a white surface, a dim backdrop and a dark return action. The gallery uses its reference reader. |
| Presets | Compact, outlined rectangles become black with white type when their exact width is selected. Leave other values unselected. |
| Width | Use a blue slider thumb and a numeric text field with a visible px unit. A pink border and adjacent correction mark invalid input. Keep the last measured size visible. |
| Ruler | Tint the expanded button blue. Mark 768 px with a dashed pink line and the current width with a solid blue tick. Give the exact boundary its own text. Place three inspection stops below the scale. |
| Specimen | Use a pale stage and white metric tiles with blue, fuchsia and pink trends. Align the scale percentage and actual column count outside the preview. Show Actual size only when scaled down and Fit preview when inspecting at full size. |
| Code | Use a dark code window in an 8 px gray frame. A sky fill marks the winning class. A pink underline marks the inspected class independently. Show the declaration below a divider when expanded. |

| 区域 | 视觉表现 |
| --- | --- |
| 页首 | 黑色胶囊按钮打开规则说明。独立版为白色弹窗、暗色遮罩与深色返回操作，图库使用共用阅读页。 |
| 预设 | 描边矩形按钮仅在精确匹配时变为黑底白字，其余保持未选。 |
| 宽度 | 蓝色滑块配带 px 单位的数值文本框。输入无效时用粉色边框和就近提示，仍展示上次实测尺寸。 |
| 标尺 | 展开按钮使用浅蓝底，粉色虚线标记 768 像素，蓝色实线标记当前值。正好到达断点时单独说明，标尺下提供三个临界宽度入口。 |
| 示例 | 浅色画布上的白色卡片按顺序展示蓝、紫红和粉色走势。缩放比例和实际列数置于预览外。缩小时提供原尺寸入口，查看原尺寸时提供适应宽度入口。 |
| 代码 | 深色代码窗配 8 像素灰边。天蓝底代表生效类，粉色下划线独立标记正在查看的类，展开后在分隔线下展示声明。 |

At 620 px and below, wrap the controls and give the width field its own line. Use 44 px button targets, a pale blue hover, a deeper pressed fill and an offset blue focus ring. On slate, use a bright sky outline.

容器宽度不超过 620 像素时控件换行，宽度输入单独成行。按钮高度至少 44 像素，悬停浅蓝、按下加深，焦点使用外置蓝色框，深色背景用亮天蓝色框。

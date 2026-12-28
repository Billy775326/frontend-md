# MongoDB · Shipping order explorer

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mongodb/DESIGN.md) · [Styles](../../../examples/gallery/mongodb.css) · [Interaction rules](UX.md)

Use a deep teal (#001e2b) collection header and a white inspection surface. Use Euclid Circular A with an Arial fallback for the interface and Source Code Pro with a monospace fallback for keys, values and addresses. Reserve bright green (#00ed64) for Copy path.

集合标题使用深青色，检查区使用白色。界面字体优先使用 Euclid Circular A，回退 Arial。键、值和路径优先使用 Source Code Pro，回退等宽字体。亮绿色主操作用于复制路径。

## Selection states · 选择状态

| Surface | Treatment |
| --- | --- |
| Orders | Use outlined pills on teal. A green edge and pale fill mark the selected order. Keep the order ID above the path. |
| Tree | Indent fields under their index with fine vertical rules. Use a right-pointing disclosure arrow for a closed object and a down arrow with mint fill for an open one. Align key, value and type. |
| Field | Give the selected row a dark green border and pale fill. Show quoted strings and bare numbers with text type labels. Separate the selected value from the path with a rule. |
| Copy | Darken the green pill on hover and press. Use gray for unavailable or pending copy. Show feedback beside the trigger and a focus ring around the selected path on failure. |
| Refresh and reference | Show a sample change in a soft gray band. Keep the reason for lost selection visible. Collection opens a pale dialog over a dark teal backdrop or the shared gallery reader. |

| 区域 | 表现 |
| --- | --- |
| 订单 | 深青底使用描边胶囊按钮，选中订单带绿边和浅色填充。路径上方保留订单编号。 |
| 文档树 | 使用细竖线与缩进表示字段所属下标。收起用右箭头，展开用向下箭头和薄荷色底，键、值与类型对齐。 |
| 字段 | 当前行使用深绿边和浅色底。字符串带引号，数字直接显示，两者均附类型文字。分隔线区分路径与所选值。 |
| 复制 | 绿色按钮悬停和按下时逐步加深，不可用或等待时为灰色。按钮旁显示结果，复制失败时选中路径并显示焦点框。 |
| 刷新与说明 | 浅灰区展示样本切换和所选项消失的原因。集合说明使用浅色弹窗与深青遮罩，图库沿用阅读页。 |

Use 44 px minimum targets. Use green focus indicators on both backgrounds with a lighter green on teal. At 850 px and below place the path after the tree. At 520 px and below give each key a full line above its value and type.

按钮高度至少 44 像素。焦点框为绿色，在深青底上使用更亮的绿色。容器不超过 850 像素时路径移至文档树下方，不超过 520 像素时字段名独占一行，值和类型在下一行。

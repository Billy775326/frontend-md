# Cohere · Retrieval evaluation

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md) · [Evaluation styles](../../../examples/gallery/cohere.css) · [Comparison workflow](UX.md)

Put the collection in a deep green band (#003c33) above the white research table. The dataset applies to both runs. Preserve the illustration on the right, the small coral diamond and the monospaced evaluation label. In this [fictional evaluation](../../../examples/gallery/cohere.js), evidence ranges from the whole collection to one answer’s rank. Reduce the type size at each level and keep numbers tabular.

深绿横幅中的数据集对两次检索同时生效。保留右侧插画、珊瑚色菱形和等宽标签。白底评测表从总体得分逐级细化到单条答案的排名，字号随之减小，数字等宽。示例为虚构评测。

## Reading the results · 阅读结果

| Element | Appearance |
| --- | --- |
| Dataset | Use a white pill with dark text for the current collection. The alternative has a light outline and takes a lighter green fill on hover. Use a peach focus ring here and a blue 3 px ring on white. |
| Scores | Align A’s green circle and B’s violet square with the run names. Give each its own tinted surface, percentage, hit count and bar on the same scale. Keep export and comparison actions separate from the values. |
| Missing B | Use a stone inset with “Run B unavailable” and a dark load button in place of the percentage and bar. In the enhanced view a pale peach strip carries “No paired score” and the required snapshot. |
| Paired results | Set the lead in larger text. In expanded comparison show the four segments with matching labels and counts underneath. Keep the exception link underlined. Flag the losing topic with a peach pill naming the run and hit deficit. |
| Sample query | Use a plus for a closed topic and a minus for the open one. Extend the light gray row background across the example. Put the expected answer below the question and write Hit, Miss or Not loaded next to the run. Keep Close example beneath the evidence. |

选中数据集用白底深字，未选项用描边。两次检索通过圆形与方形、名称、数值和统一刻度区分。缺测时以文字和加载入口替代分数条。增强版另列所需版本。展开比较后，分段图下方逐项列出命中数，逆转总体结论的主题标明损失。主题加减号与展开状态一致，浅灰底连接主题、问题、预期答案及命中情况。

## Loading results · 加载结果

Keep setup and snapshot dialogs white with rounded corners and a dim navy backdrop. In the picker, display version and query count together. Use a fine gray border for an available option and a green edge, checked radio and mint fill for the selection. Leave Use results gray until selection. In the base edition an incompatible submission shows a red explanation above Cancel and Use results. In the enhanced edition the unavailable row stays legible in gray with its reason underneath. A ready primary pill turns dark green on hover.

设置和快照选择器使用白色圆角弹窗与深蓝遮罩。版本与问题数并列，选中项显示绿边、浅绿底和已选单选框。未选择时提交按钮为灰色。基础版提交不兼容结果后在操作区上方显示红色原因。增强版将不兼容项置灰，并在其下说明原因。

At 540 px and below let the topic span the row and place a label above each value. Give the query count a separate line below the comparison action. Keep both score cards side by side and let the sample span the full table width.

宽度不超过 540 像素时，主题独占一行，数值各带列名。问题数移到比较操作下方。两张得分卡仍并排，问题样例占整行。

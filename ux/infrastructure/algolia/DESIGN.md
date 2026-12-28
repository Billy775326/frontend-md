# Algolia · Search ranking lab

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md) · [Ranking styles](../../../examples/gallery/algolia.css) · [Query and scoring behavior](UX.md)

Use midnight navy (#000033) behind the search field and a quiet gray (#f6f6f6) behind the product comparison. Prefer tightly tracked Sora headings with an Arial fallback. Reserve the electric blue gradient for Search and the main scoring action. Use small, distinct bag illustrations and stable inventory IDs to identify products.

深蓝色检索区配浅灰色对比区。标题优先使用紧排的 Sora，回退 Arial。电蓝渐变仅用于搜索和主要调权操作。用不同的箱包图形和固定库存编号区分商品。

## Query and ranking states · 查询与排名状态

| Surface | Appearance |
| --- | --- |
| Settings | White outline against navy. Standalone files show a white dialog over a dim backdrop with a blue return button. The gallery uses its reference reader. |
| Search | Use a deep blue field, white query text and a lime focus ring. Show an empty-query warning beside a coral border. The results heading repeats the submitted query even while the field holds a different draft. |
| Weights | Show the current bonus numerically. Apply a blue outline and tint to pressed controls, with distinct text for removing a bonus. Pair the movement summary with the live-index notice. |
| Products | Keep a stable row per item, aligned baseline and preview ranks, and a separate control for score details. Show movement in words with green gains and brown losses. Expanded rows reveal base score, bonus and match reason on lavender. |
| No hits | Retain the query, replace the scoring surface with the empty message and offer a return to the sample search. |
| Feedback | Keep targets at least 46 px high. Lighten outlined controls on hover and deepen the gradient action on press. Use blue keyboard outlines on light surfaces. |

| 区域 | 视觉表现 |
| --- | --- |
| 设置 | 深蓝底配白色描边。独立版以遮罩衬托白色弹窗和蓝色返回按钮，图库使用共用阅读页。 |
| 搜索 | 深蓝输入框、白字和亮黄绿色焦点框。空查询使用珊瑚色边线和相邻提示。编辑草稿时结果标题仍显示已经提交的查询。 |
| 权重 | 数字展示当前加分。选中按钮用蓝色描边和浅蓝底，移除加分使用明确文字。位次摘要旁保留线上索引状态。 |
| 商品 | 每项使用稳定的行，基准与预览位次对齐，另设分数明细入口。绿色表示上升，棕色表示下降，均配文字。展开后使用浅紫底展示基础分、加分和命中原因。 |
| 零结果 | 保留查询，调权区替换为无结果说明与恢复示例查询的按钮。 |
| 反馈 | 操作目标高度至少 46 像素。描边按钮悬停时提亮，渐变按钮按下时加深，浅色面使用蓝色键盘焦点框。 |

Below 821 px move row actions beneath the rank pair. At 540 px and below give the product its own line and keep both ranks side by side. The query summary has an opaque surface so moving rows stay legible.

容器低于 821 像素时，操作移至位次下方。不超过 540 像素时，商品独占一行，两个排名保持并排。查询摘要使用不透明底色，避免与滚动内容重叠。

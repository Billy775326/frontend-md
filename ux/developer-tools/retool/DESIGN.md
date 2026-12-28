# Retool · Customer directory

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md) · [Mapping styles](../../../examples/gallery/retool.css) · [Binding rules](UX.md)

Keep the charcoal canvas (#151515) continuous through the masthead. Set a light, tightly tracked Saans heading above a joined field inspector and bone preview (#e9ebdf). Use Px Grotesk for labels and Arial as the local fallback. The source panel occupies 30% of the board with a 262 px minimum. Align the two panels at their top edge.

深炭色画布延伸至页首。轻字重、紧字距的 Saans 标题位于相连的字段面板和骨白色预览区上方。标签优先用 Px Grotesk，缺少字体时使用 Arial。来源面板占工作区的 30%，最窄 262 像素，两区顶部对齐。

## Mapping states · 映射状态

| Surface | Appearance |
| --- | --- |
| Source | Use outlined rectangular rows for field choices. The selected row has a sky tint (#d8e6f3), blue leading edge and check. Set the full field path on charcoal in monospace. |
| Unavailable | Strike through the disabled field name and show an exclamation mark. Leave the binding path visible with a warm warning and an adjacent restore action. Put “Export paused” in the download position when the active source is unavailable. |
| Preview | Use a ruled grid with the customer's name and stable key in the first column. Keep the City header and every City cell blue-tinted. Use text to distinguish changed, unchanged, blank, fallback and unavailable results. |
| Comparison | Insert the Home → Billing column before City. Keep the output column highlighted. In the enhanced view show the mapping, counts and write status above the grid. |
| Blank policy | Give the active option a deep green fill and check. Identify a substituted value as “Home fallback” in its own cell. |
| Actions | Use a bone pill for comparison against charcoal and a dark pill for mapping download against bone. In standalone files use a bone dialog and dark return button for Schema. The gallery uses its reference view. |

来源选项使用矩形描边。浅蓝色底、蓝色侧线和对勾标出选中项，完整路径使用深底等宽字。来源失效时禁用项带删除线和感叹号，路径仍在，恢复入口紧邻提示。当前绑定来源不可用时，在下载处显示暂停导出。

表格首列固定呈现姓名与记录编号。城市列和表头保持蓝色底，比较列插在城市列之前。增强版将映射、计数和写入状态放在表格上方。使用文字区分变化、不变、空值、回退及不可用。回退选项启用时使用深绿底和对勾，受影响单元格注明回退来源。对照和下载使用深浅反转的胶囊按钮。

## Focus and width · 焦点与宽度

Use controls at least 44 px high. Tint the fill on hover or press. Use a 3 px light blue focus outline on charcoal and dark blue on bone. Keep focus independent of selection. At 895 px and below place the inspector above the preview with both fields side by side. At 570 px and below give each customer a block with the key on the name line. Repeat the label above each field value and retain semantic column headers.

控件至少高 44 像素，悬停和按下改变底色。深底用浅蓝焦点环，浅底用深蓝焦点环，宽 3 像素，焦点与选择分开。宽度不超过 895 像素时来源面板移至预览上方，两个字段并排。不超过 570 像素时每条记录单独成组，编号和姓名同行，各值上方重复字段名，保留表头语义。

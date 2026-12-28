# ClickHouse · Query activity

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md) · [Log styles](../../../examples/gallery/clickhouse.css) · [Selection rules](UX.md)

Set the largest value for the active metric in electric yellow (#faff69) directly on black (#0a0a0a). Keep its unit and query ID together. Pair the wide query list with a charcoal SQL surface (#1a1a1a) in a 7 to 5 ratio. Use Inter with an Arial fallback and JetBrains Mono with a monospace fallback for queries and figures.

当前排序指标的最大值使用亮黄，置于近黑底色上，保留单位与查询编号。查询列表与炭灰色 SQL 卡片按 7 比 5 排列。正文使用 Inter，回退 Arial，查询语句与数值使用 JetBrains Mono，回退系统等宽字体。

## Reading the log · 日志状态

| Control | Visual treatment |
| --- | --- |
| Time window and sort | Outline the active interval in yellow. The yellow sort action brightens on hover and darkens to #e6eb52 on press. A down arrow marks the sorted column. |
| ID filter | Show typed text in white and the hint in gray. Dim Clear when empty. With no results use a dash for the maximum and place Show all reads in the list. |
| Query | Use a chevron, tinted row and yellow edge for selection. In the enhanced log use white time bars and yellow scan bars with right-aligned values and distinct units. |
| SQL and comparison | Use blue keywords in a dark code window. Show a previous selection with a Historical label and amber guidance. Dim comparison when unavailable. Expanded comparisons align both IDs and two columns of values under the signed difference in words. |
| Query window | Use a dark dialog and dim backdrop in the standalone edition. The gallery uses its shared reader. |

| 控件 | 视觉表现 |
| --- | --- |
| 时间范围与排序 | 当前区间使用黄边，黄色排序按钮悬停变亮、按下加深。降序列显示向下箭头。 |
| 编号筛选 | 输入为白色，提示为灰色。空输入时清除按钮变暗。无结果时最大值使用横线，列表内提供恢复全部记录的操作。 |
| 查询行 | 选中行带箭头、浅黄底色和黄边。增强版以白色条表示耗时，黄色条表示扫描量，数值右对齐并保留各自单位。 |
| SQL 与对比 | 深色代码窗中使用蓝色关键词。历史记录以文字和琥珀色提示标识。无法比较时按钮变暗。展开后用文字写出差值方向，两条查询的编号、行数与耗时分别对齐。 |
| 查询说明 | 独立版显示深色弹窗与遮罩，图库沿用共用阅读页。 |

Use 44 px minimum targets, lighter charcoal on hover, darker pressed contrast against the yellow action and white keyboard outlines. Stack the SQL panel below the list at 875 px and below. At 520 px and below, stack the page statistic and give the filter and sort action their own rows.

控件高度至少 44 像素，深色控件悬停与按下逐步提亮，黄色操作按下加深。键盘焦点使用白色外框。容器宽度不超过 875 像素时，SQL 区下移。宽度不超过 520 像素时统计值另起一行，筛选与排序各占一行。

# Databricks · Dataset lineage

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md) · [Styles](../../../examples/gallery/databricks.css) · [Interaction rules](UX.md)

Alternate a warm report band (#f9f7f4), a navy trail (#0b2026) and white inspection space. Use DM Sans with an Arial fallback for actions and titles. Set the dataset names, revisions and job path in DM Mono with a monospace fallback. Preserve square corners and a single red upstream action.

暖灰报表区、深蓝绿色路径区与白色详情区依次排列。操作和标题优先使用 DM Sans，缺失时回退 Arial。数据集名称、版本和作业路径使用 DM Mono，回退系统等宽字体。保留直角控件与唯一红色上溯操作。

## Trace states · 追溯状态

| Surface | Visual treatment |
| --- | --- |
| Report | Show both revisions as square buttons. Fill the selected snapshot with navy and repeat its full identity above the trail. |
| Ancestry | Pale blue links lead back toward the report. A teal block with a mint edge marks the current dataset. Use the hidden count at the middle of a collapsed trail. |
| Job path | Mark open disclosures in mint. Give each transformation one line with the incoming version, job number and output. Separate wrapped lines with rules on narrow screens. |
| Record | Align the inspected input and the adjacent job in two columns. Use a pale blue strip for the enhanced count summary. Mark restricted access with a dark red edge and a visible explanation. |
| Actions | Use red for upstream and navy for returning. Darken red and lighten navy on hover. Deepen both fills on press. Outline keyboard focus in blue on light bands and mint on dark bands. The catalogue opens in a warm dialog with a dim backdrop or the gallery reader. |

| 区域 | 表现 |
| --- | --- |
| 报表 | 两个直角按钮展示快照版本，选中项使用深蓝底色，路径上方再次标明完整报表版本。 |
| 层级 | 浅蓝色可点击项指向报表方向，当前节点使用薄荷色边线和青色底。折叠后在路径中段标出隐藏数量。 |
| 作业路径 | 展开控件使用薄荷色。每段按输入版本、作业号、输出版本排列，窄屏换行后用分隔线区分作业。 |
| 详情 | 当前输入与相邻作业分两列对齐。增强版用浅蓝底汇总输入输出数量，受限时使用暗红边线和文字说明。 |
| 操作 | 上溯为红色，返回为深蓝色。悬停时红色加深、深蓝提亮，按下时两者加深。键盘焦点在浅底上为蓝色、深底上为薄荷色。目录使用暖灰弹窗与遮罩，图库沿用阅读页。 |

Keep targets at least 44 px tall. At 740 px and below, stack the detail columns and the return path. At 480 px of height or less, let the target heading scroll away.

控件高度至少 44 像素。容器不超过 740 像素时路径和详情分别纵排。视口高度不超过 480 像素时，目标标题随页面滚动。

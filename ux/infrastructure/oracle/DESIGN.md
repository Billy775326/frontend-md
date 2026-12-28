# Oracle · Purchase reconciliation

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md) · [Styles](../../../examples/gallery/oracle.css) · [Interaction rules](UX.md)

Reserve red (#c74634) for the wordmark. Set the product title in Georgia on warm gray with a short gold rule. Use Oracle Sans with an Arial fallback and tabular figures in the white comparison table. Place the expanded source one neutral step below its purchase line.

红色仅用于字标。暖灰背景上以 Georgia 排列产品标题，下方配短金线。白色对照表使用 Oracle Sans，回退 Arial，数字使用等宽数位。展开的收货凭证在对应采购行下方用略深的中性色区分。

## Receipt states · 凭证状态

| Surface | Treatment |
| --- | --- |
| Quantity table | Right-align ordered, received and billed quantities. Keep the item and action left-aligned. Pair the purchase line number with the item name. |
| Exceptions | A pale teal strip in the enhanced view shows the calculation. Display filtered and total line counts separately. Use a text message for a matched order with no exceptions. |
| Receipt | Fill the open trigger and selected delivery in charcoal. Align the receipt ID with the order and purchase line. Show each delivery contribution in the expanded panel. |
| Lookup failure | Keep the receipt heading visible and replace the posted detail with a message and Retry receipt. Retain the independent posted totals in the table. |
| Controls | Use 4 px corners and 44 px minimum height. Light controls darken on hover and press. Filled controls lighten on hover and deepen on press. Keyboard focus is teal. Source documents uses a warm white modal with a dim backdrop or the gallery reader. |

| 区域 | 表现 |
| --- | --- |
| 数量表 | 订购、收货、开票数右对齐，商品和操作左对齐。行号与商品名成组。 |
| 例外 | 增强版使用浅青色横条展示计算过程。区分筛选行数与总行数，全部匹配时提供空结果说明。 |
| 凭证 | 展开按钮和当前收货批次使用炭灰填充。凭证号、采购单号和行号放在一起。展开区显示各批次贡献。 |
| 查询失败 | 保留凭证标题，用原因和重试按钮替换明细。表中保留独立的已入账汇总值。 |
| 控件 | 使用 4 像素圆角，最小高度 44 像素。浅色控件悬停和按下加深，深色控件悬停提亮、按下加深。键盘焦点为青色。单据说明使用暖白色弹窗与遮罩，图库沿用共用阅读页。 |

At 740 px and below move item identity above the three quantities, repeat their labels and place the inspection action below them. Keep the receipt immediately after the corresponding line.

容器不超过 740 像素时将商品身份放到三个数量上方，每行重复数量标签，检查操作置于数量下方。凭证紧随原采购行。

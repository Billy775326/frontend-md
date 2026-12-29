# Wise · Transfer quote

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md) · [Styles](../../../examples/gallery/wise.css) · [Interaction rules](UX.md)

Use a 900-weight Wise Sans heading with Inter and system fallbacks on pale sage #e8ebe6. Pair the title with a white converter and a lime #9fe870 primary action. Give the GBP input and EUR output the same heavy tabular figures.

浅灰绿 #e8ebe6 底色上采用 900 字重 Wise Sans 标题，后备字体为 Inter 和系统字体。白色换算卡配亮绿 #9fe870 主按钮。英镑输入和欧元结果使用相同的粗体等宽数字。

| Surface | Visible states |
| --- | --- |
| Amount | Keep the pound sign and value on one line inside a rounded border. Use a dark green focus outline around the whole input. Invalid text has a red border and a written range and format. |
| Terms | Group fee, rate and quote ID between the amounts. Show Expired on yellow, Ready for review in dark green and a failed refresh in red text. Reference terms have a separate previous-quote caption. |
| Difference | Use a pale green panel for the fee change, unchanged rate and signed recipient change. The outlined math disclosure turns lime when open. Show the fee subtraction and exchange on separate lines. |
| Review | Give the dialog a dim green backdrop, a white surface and a summary with both currency codes. Use outlined secondary pills, muted sage disabled actions and a tick for the simulated failure. Hover lightens the fill, press deepens it and focus adds an outer green ring. |
| Narrow widths | Tighten the heading and padding at 960 px. At 760 px stack the heading above the converter. Let actions occupy the full width and keep each button at least 48 px tall. |

| 区域 | 视觉状态 |
| --- | --- |
| 金额 | 圆角框内英镑符号和数字同排。聚焦时整框有深绿外环。无效输入使用红框，并用文字写明范围和格式。 |
| 条件 | 在两端金额之间排列费用、汇率和报价编号。过期为黄色底，可复核为深绿色，刷新失败用红字。旧报价有单独的参考说明。 |
| 差额 | 淡绿区列出费用变化、汇率未变和带正负号的到账差额。算式按钮由描边变为亮绿填充。扣费与换算各一行。 |
| 复核 | 弹窗用深绿遮罩、白色面板和注明两种币种代码的摘要。次要按钮描边，禁用时为灰绿色，模拟失败用勾选标记。悬停时底色变亮，按下加深，聚焦显示绿色外环。 |
| 窄屏 | 960 px 及以下收紧字号和内边距。760 px 及以下标题位于换算卡上方，操作按钮占满可用宽度，高度至少 48 px。 |

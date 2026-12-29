# Revolut · Account balances

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md) · [Styles](../../../examples/gallery/revolut.css) · [Interaction rules](UX.md)

Place a large, medium-weight Aeonik Pro heading on a black canvas with Arial fallback. Pair the balance with an original card illustration. Keep the selected account name and currency legible on the card, above the balance and in the account selector.

黑色背景配大号中等字重 Aeonik Pro 标题，缺少字体时回退到 Arial。余额旁配原创卡面插画。卡面、余额上方和账户选择器中保留清晰的账户名和币种。

| Surface | Visible states |
| --- | --- |
| Accounts | Daily uses cobalt violet #494fdf and Travel uses teal #00a87e. The selector pairs a colored dot with text and a white selected outline. A dark translucent backing separates the currency label from the card waves. |
| Amounts | Use a large white figure and a smaller gray caption. In private view show four fixed dots for every amount and an Amounts hidden caption. Keep the account labels and currency codes readable. |
| Activity | Give the charcoal ledger 20 px corners and thin separators. Closed rows have a plus. Open rows have a minus with an inset black detail band for merchant, method and amount. |
| Responses | Loading and Unavailable replace the balance with words and replace the ledger rows with a status. The retry pill is white. A discarded response has an explanation near the simulation controls. |
| Controls | Use white pills for primary actions, dark pills for utilities and violet for armed simulations. Mute disabled text. Add a light hover rim, pale gray pressed fill and offset blue focus ring. Standalone notes use charcoal and white. |
| Narrow widths | Tighten the display type and spacing at 820 px. At 660 px put the balance before the card, stack details as needed and retain at least 48 px button height. |

| 区域 | 视觉状态 |
| --- | --- |
| 账户 | 日常账户用钴紫 #494fdf，旅行账户用青绿 #00a87e。选择器以彩色圆点配文字，当前项有白色描边。卡面币种标签使用深色半透明底隔开波纹。 |
| 金额 | 大号白字金额配浅灰说明。隐藏时每笔金额固定显示四个圆点，并显示已隐藏说明，保留账户与币种文字。 |
| 流水 | 炭黑区域采用 20 px 圆角和细分隔线。收起时显示加号，展开后改为减号及黑色内嵌详情，列出商户、方式和金额。 |
| 响应 | 加载中和不可用状态用文字替代余额和流水行。重试按钮白底，过期响应说明位于模拟控件旁。 |
| 控件 | 主要操作用白色胶囊，辅助操作深底，已启用的模拟选项用紫色。禁用文字变暗。悬停显示浅色边框，按下为浅灰底，聚焦时有蓝色外环。独立页备注使用炭黑和白色。 |
| 窄屏 | 820 px 及以下收紧字号和间距。660 px 及以下先显示余额再显示卡面，详情按需换行，按钮高度至少 48 px。 |

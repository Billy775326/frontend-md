# Coinbase · Asset activity

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md) · [Styles](../../../examples/gallery/coinbase.css) · [Interaction rules](UX.md)

Keep Wallet 19 on white with one #0052ff accent. Use regular Coinbase Display or system headings and Coinbase Sans or Arial body text. Give the confirmed amount more space than the activity rows. Set the balance and simulation area on separate soft-gray bands without shadows.

钱包 19 使用白底和单一 #0052ff 蓝色强调。常规字重的 Coinbase Display 或系统字体用于标题，Coinbase Sans 或 Arial 用于正文。已确认余额比流水行更醒目。余额与模拟区各用一块浅灰底，无投影。

| Surface | Visible states |
| --- | --- |
| Balance | Keep the number with its AUR unit and last confirmed UTC time. Place pending or unverified units beside the Transfers heading. Zero outstanding units remain visible after settlement. |
| Activity | Keep the reference over the event time, with the signed amount over its written state. Use quiet dividers. An expanded receipt has a pale blue trigger and a blue left rule, with receipt ID, times and balance arithmetic. Ignored events appear below the calculation. |
| Simulation | Use a blue primary pill and gray secondary pills. In the unknown state, keep the balance and show a refresh action. Use a muted disabled state for unavailable restart, blue inset edges for hover, deep blue on press and an outer ring on keyboard focus. Standalone wallet details use a white rounded dialog. |
| Compact screens | Below 791 px hide the ornamental stacks and wrap the wallet location. At 610 px and below, keep the amount beside its reference and put the receipt control underneath. Stack simulation controls at full width. |

| 区域 | 视觉状态 |
| --- | --- |
| 余额 | 数值和 AUR 单位同排，旁边保留最近确认的 UTC 时间。待处理或待核实的数量在流水标题旁单列。入账后仍显示待处理量为零。 |
| 流水 | 编号下方为事件时间，带正负号的金额下方用文字标明状态。行间用细线分隔。收据展开时入口变浅蓝，蓝色左边线旁显示编号、时间与余额算式，忽略的事件在算式下方。 |
| 模拟 | 蓝色胶囊主操作搭配灰色次操作。状态未知时保留余额并显示刷新操作。不可用的重启按钮置灰，悬停加蓝色内框，按下深蓝，键盘焦点显示外环。独立页钱包详情采用白色圆角弹窗。 |
| 紧凑屏幕 | 791 px 以下隐藏装饰插图，钱包位置另起一行。610 px 及以下金额与编号并列，收据入口移到下方，模拟操作纵向铺满。 |

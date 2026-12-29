# Binance · Market watch

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md) · [Styles](../../../examples/gallery/binance.css) · [Interaction rules](UX.md)

Use a near-black #0b0e11 canvas, #1e2329 chart and replay surfaces, and restrained BinanceNova and BinancePlex typography with a sans-serif fallback. Use tabular figures. The selected instrument and primary replay control share the yellow #fcd535 accent.

近黑色 #0b0e11 画布配 #1e2329 图表与回放区。采用轻量 BinanceNova 和 BinancePlex 字体，无衬线回退，数字等宽。选中标的和主要回放操作共用 #fcd535 黄色强调色。

| Surface | Visible states |
| --- | --- |
| Watchlist | Left-align pairs and align numbers on the right. A yellow edge and tinted button identify the selected pair. Use signed USD deltas since 09:55 UTC in green or light red. A delayed row keeps its quote, timestamp and written status. |
| Chart | A yellow trace connects consecutive samples. A white dot marks the inspected observation. Dashed verticals and breaks mark unobserved minutes. The chart heading retains the last received value even during history inspection. |
| Timing | The expanded area aligns two minute strips, timestamps and written lag. Filled blocks mark receipts. Empty blocks mark waiting minutes, dashed borders mark gaps after reconnection. |
| Actions | Controls have 6 px corners. Secondary actions use charcoal. Hover adds a yellow edge, pressed uses amber and keyboard focus adds a blue ring. Unavailable history or replay controls are muted. Standalone settings appear in a dark rounded dialog. |
| Narrow screens | Stack the replay below the chart at 840 px. At 610 px and below keep pair, USD amount, signed change, time and status together in a compact row group. Show the change baseline above the list. |

| 区域 | 视觉状态 |
| --- | --- |
| 自选列表 | 交易对左对齐，数字右对齐。黄色边线和有底色的按钮标明选中项。自 09:55 UTC 起的美元差额用正负号配合绿色或浅红色。延迟行保留报价、时间及文字状态。 |
| 图表 | 黄线连接连续样本，白点表示正在查看的记录。竖向虚线和折线断点表示缺失分钟。查看历史时顶部保留最后收到的报价。 |
| 时间对照 | 展开后对齐两条分钟刻度、时间与文字差额。实心格表示收到报价，空格表示等待，虚线边框表示重连后留下的缺口。 |
| 操作 | 控件使用 6 px 圆角。次操作为炭灰色，悬停加黄色细边，按下变为琥珀色，键盘焦点显示蓝环。不可用的历史与回放按钮置灰。独立页设置用深色圆角弹窗。 |
| 窄屏 | 840 px 及以下回放区移至图表下方。610 px 及以下将交易对、美元金额、带符号差额、时间和状态紧凑分组，列表上方显示差额基准。 |

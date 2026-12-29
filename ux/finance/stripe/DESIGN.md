# Stripe · Webhook delivery

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md) · [Styles](../../../examples/gallery/stripe.css) · [Interaction rules](UX.md)

Use a full-width mesh of pale blue, magenta and indigo above a near-white technical workspace. Set Webhook delivery in light sohne-var with system fallbacks. Pair the navy heading with a monospaced event type and ID. Use tabular figures for times and attempt numbers.

浅蓝、洋红与靛色渐变覆盖顶部，下方为近白色工作区。标题用细字重 sohne-var，缺少字体时使用系统字体。深蓝标题下方用等宽字列出事件类型与编号。时间和尝试序号使用等宽数字。

| Surface | Visible states |
| --- | --- |
| Destination | On white rows align the path, attempt number and status, last HTTP attempt and UTC time. Pair Delivered with green, Failed with ruby and Queued or Unconfirmed with amber text. |
| Retry scope | The expanded navy block separates the excluded destination from the eligible, queued, uncertain or completed destination. The event ID heads both the scope and the logs. |
| Attempt log | A dark inset lists each attempt by number with its own status, code or No reply and timestamp. Add Reconciled to a recovered response. Use a light violet fill on expanded disclosure controls. |
| Actions | Reserve solid #533afd for retry or reconciliation. Other actions use indigo outlines and the payload button is navy. Show a lavender hover edge, deep indigo press and separate navy focus ring. The standalone payload dialog has a white surface. |
| Narrow widths | At 1024 px put actions below the fields. At 680 px place the last response on its own line and stack the scope blocks. Let timestamps wrap as a group and keep controls at least 44 px tall. |

| 区域 | 视觉状态 |
| --- | --- |
| 端点 | 白色行对齐路径、当前尝试序号与状态、上次 HTTP 响应的序号与 UTC 时间。送达用绿字，失败用红字，排队和未确认用琥珀色文字。 |
| 重试范围 | 展开的深蓝区域分别列出排除端点及可重试、排队、待核查或已完成的端点。范围和日志标题均带事件编号。 |
| 尝试日志 | 深色内嵌区按序号列出状态、响应码或未收到响应及时间。核查找回的响应带核实标记。展开按钮采用浅紫底。 |
| 操作 | 实色 #533afd 用于重试或核查。其他操作采用靛色描边，载荷按钮用深蓝色。悬停时浅紫外缘，按下深靛色，焦点使用独立深蓝外环。独立页载荷弹窗白底。 |
| 窄屏 | 1024 px 及以下操作移至字段下方。680 px 及以下最后响应单独成行，重试范围纵向排列。时间整体换行，按钮高度至少 44 px。 |

# VoltAgent · Inspect agent events

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md) · [Console styles](../../../examples/gallery/voltagent.css) · [Interaction rules](UX.md)

Use a continuous #101010 canvas with #3d3a39 hairlines and 8 px editor corners. Set the title in Inter or the system sans at 32–60 px, with 14–15 px monospace text for trace values. Use #00d992 for the active cursor, its timing mark and the follow action. Keep ordinary successes gray and readable. Both editions use the [same eight records](../../../examples/gallery/voltagent.js).

整页使用近黑底色、细灰边和 8 像素圆角。大标题使用无衬线字体，时间、编号和耗时使用等宽字。亮绿用于当前事件、对应的耗时标记和跟随操作，普通成功记录保留灰白文字。两版使用相同的八条回放记录。

## Control states · 控件状态

| Element | Appearance |
| --- | --- |
| Trace context | Outlined header action. Open the gallery reader with a visible selected note or a dark standalone dialog with a light heading, three paragraphs and green return action. |
| Trace cursor | A small waveform echoes event order above the editor. Give the selected row a green left edge and dark tinted fill. Repeat the ID, operation, time and duration in the detail area. Keep Timeout and OK in text. |
| Follow | Keep a single green control above the scrollable log. Label the paused state with a waiting count and Resume. With no pending events use Resume following. |
| Filter | The inactive outline reads Failures only. With the filter applied show All events on a tinted surface with a green edge. Identify hidden selections in a separate sentence. |
| Timing | When inspecting the timeout in the enhanced view, align both attempts on a 900 ms scale. Label the outcome and duration at opposite ends. |
| Event JSON | An outlined button with Show or Hide text and an expanded tint. Render the open payload in a bordered monospace inset with wrapped long values. |
| Transport | A separate connection row displays stale, gap and completed states in words. Keep the retry or replay action in the same slot. Report the most recent event time in UTC above the list. |
| Capture | A bounded record beneath the console shows saved IDs, connection state, buffered count and a distinct Download JSON link. |
| Input feedback | Use at least 44 px targets. Hover brightens dark surfaces, pressing deepens the fill, and keyboard focus draws a white ring. Inset the row ring to avoid clipping inside the log. |

说明入口使用描边，独立页弹窗沿用深色主题。行首亮绿标记与上方波形对应，选中事件的编号、时间与耗时在下方重现。暂停时在恢复按钮上显示等待数量。筛选生效时改变描边与文字，选中行被隐藏时单独说明。超时和重试使用同一标尺。展开 JSON 后保留换行和边框。连接状态独立于跟随状态，快照单列编号和下载入口。悬停与按下使用不同底色，键盘焦点用白色外圈，日志行的焦点环画在边界内。

## Narrow layouts · 窄屏

At 767 px and below move the waveform beneath the title. Keep the event ID, time and operation on one line and put the outcome and duration beneath. At 500 px and below stack the actions. The log scrolls within 300 px, leaving the follow button outside its scroll area.

宽度不超过 767 像素时，波形移到标题下方。编号、时间、操作在首行，结果与耗时在第二行。到 500 像素时操作纵向排列。日志滚动区最高 300 像素，跟随按钮留在滚动区之外。

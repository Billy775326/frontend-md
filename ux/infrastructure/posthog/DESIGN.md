# PostHog · Session replay

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md) · [Styles](../../../examples/gallery/posthog.css) · [Interaction rules](UX.md)

Keep the olive ink (#23251d), cream page (#eeefe9), white checkout frame, soft 6px edges and 16px gutters. Use IBM Plex Sans when available and Arial or sans-serif offline. The illustrated hedgehog sits above the player, outside the recorded shop.

沿用橄榄色文字、奶油色页面和白底结账画面，圆角 6px，栏间距 16px。优先使用 IBM Plex Sans，离线可回退到 Arial 或系统无衬线字体。刺猬插画位于播放器上方，与店铺画面明确分开。

| Surface | Visual treatment |
| --- | --- |
| Recording and controls | White notes on a shaded backdrop in the standalone file. Soft gray buttons have a dark hover edge and a deeper pressed fill. Play, Pause and Replay share a dark button with white text. Blue outlines mark keyboard focus. |
| Timeline | A 44px input holds a dark elapsed rail, amber thumb and gray privacy band with a printed interval. Press deepens the thumb. A red exclamation sits above the error and a green diamond below the bookmark. The time readout includes play state. |
| Events | The warm list sits beside the player and moves below it at 800px. The active event has a gold edge and pale fill. A written field error repeats the cause in the recording and event list. |
| Investigation | Inspect and return share a #f7a501 action, lighter on hover and #dd9001 on press. A pale amber note names the inspection origin. A saved bookmark pairs an outlined clear action with a green timestamp button. |

| 区域 | 视觉表现 |
| --- | --- |
| 录制信息与控件 | 独立文件中浅色说明窗配半透明遮罩。灰底按钮悬停时边线加深，按下时底色加深。播放、暂停、重播共用深底白字按钮。蓝框标识键盘焦点。 |
| 时间轴 | 44px 高的输入区内，深色表示已播放，滑块呈琥珀色，按下加深。灰带标注脱敏区间。错误上方为红色叹号，书签下方为绿色菱形。读数包含播放状态。 |
| 事件 | 暖色列表靠在播放器旁，宽度不超过 800px 时移至下方。当前事件浅底金边。画面和事件列表都写明错误原因。 |
| 查错 | 查错与返回共用 #f7a501 按钮，悬停变亮，按下变为 #dd9001。浅黄色说明标记查错起点。保存后并列显示描边清除按钮与绿色时间按钮。 |

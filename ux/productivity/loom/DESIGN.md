# Loom · Walkthrough feedback

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md) · [Styles](../../../examples/gallery/loom.css) · [Interaction rules](UX.md)

Keep the simulated recording larger than the comment area. Set Charlie Display over Charlie Text with Arial fallbacks. Use a white canvas and a pillowy 32px media frame with a charcoal control strip. Mint, sky and lavender frame the three chapters. Keep the caption inside the recording.

录屏模拟区比评论栏更宽。标题用 Charlie Display，正文用 Charlie Text，均可回退至 Arial。白色画布上用 32px 大圆角容纳画面和炭灰色控制区。三个章节分别采用薄荷、天蓝和淡紫背景。画面内始终显示当前说明。

| Surface | Visual treatment |
| --- | --- |
| Player | Cobalt Play, Pause and Replay share one position. The elapsed time sits beside duration. Use a white round thumb on a two-tone track. The lavender diamond above it identifies a draft in the UX edition. |
| Comment | A blue-tinted panel contains a white editor. The timestamp is dark blue. A filled pill indicates a lock. Show the time mismatch or lock condition near the field. Failed posting retains the text with a reason and retry label. A posted message has a timestamp button. |
| States | Cobalt and outlined white pills use a soft hover halo and a small press displacement. Use a blue focus ring on white and a pale one on charcoal. Inactive actions are gray. Reduced motion removes pointer movement and button displacement. |
| Narrow view | At 920px or less stack video above feedback. At 620px or less place the illustration above its caption. Allow playback actions to wrap, keep a 44px track target and preserve newlines in posted notes. |

| 区域 | 视觉表现 |
| --- | --- |
| 播放器 | 钴蓝色播放、暂停与重播使用同一位置。当前时间与总时长相邻。双色轨道上使用白色圆形滑块，体验版用上方淡紫菱形指示草稿时间。 |
| 评论 | 淡蓝面板内使用白色编辑器。时间为深蓝，锁定按钮用实底。时间差异或锁定条件紧邻输入框。发布失败保留文字，显示原因和重试标签。已发布评论配时间按钮。 |
| 状态 | 钴蓝与白色描边胶囊悬停显示浅色光圈，按下略微位移。白底焦点环用蓝色，深色控制区用浅蓝。禁用项为灰色。减少动态效果时取消指针移动和按压位移。 |
| 窄屏 | 容器不超过 920px 时视频在上、评论在下。不超过 620px 时插图排在说明上方。播放操作可换行，滑轨触控高度为 44px，评论保留原始换行。 |

# SpaceX · Mission 08

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md) · [Styles](../../../examples/gallery/spacex.css) · [Interaction rules](UX.md)

Set uppercase D-DIN headings with Arial Narrow and Arial fallbacks in white on black. Frame the fictional polar mission with a full-width generated launch photograph. Separate the schedule, reminder and original silent orbit rehearsal with fine gray rules.

黑底白色大写 D-DIN 标题，后备字体为 Arial Narrow 和 Arial。虚构的极轨任务使用生成的发射场全宽主图。时间表、提醒和原创无声轨道预演以灰色细线分隔。

| Surface | Visible states |
| --- | --- |
| Time | Use tabular numerals for dated UTC and Beijing times. Use a text status in place of a clock on hold. Keep superseded times in a muted band. |
| Reminder | The saved, stale, paused and empty states have distinct text. The saved instant is smaller than the active window. Contrast an active zone toggle with white fill. |
| Replay | Keep the recorded date and route summary beside the video. Identify paused, playing, ended and unavailable states in text. Dim a disabled play control. |
| Input and layout | Use 46 px outlined pills with white hover, gray press and offset white focus. Use black for the offline guide over a scrim. Stack clocks and media at 800 px. At 560 px stack schedule actions and place a dark plate behind the title. |

| 区域 | 视觉状态 |
| --- | --- |
| 时间 | UTC 和北京时间均带日期，数字等宽。待定时以文字替代时间。已被取代的原定时间用暗色区域呈现。 |
| 提醒 | 已保存、待更新、已暂停和空状态各有文字。已保存时间字号小于当前窗口。已开启的时区按钮用白底。 |
| 回放 | 视频旁显示录制日期和路线摘要。暂停、播放、结束和不可用分别用文字说明，禁用的播放按钮减淡。 |
| 输入与布局 | 描边胶囊按钮高至少 46 像素，悬停白底，按下灰底，焦点为外移白框。离线说明采用黑底弹窗和遮罩。宽度不超过 800 像素时钟和媒体纵排，560 像素及以下操作纵排，标题后方增加深色衬底。 |

# Cal.com · Design review

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md) · [Styles](../../../examples/gallery/cal.css) · [Interaction rules](UX.md)

Use a white booking surface with a thin gray perimeter, a 16px radius and restrained shadow. Set the meeting name in tightly spaced Cal Sans with an Inter or Arial fallback. Keep duration and video format together in the smaller metadata line. Use tabular digits for the local and UTC times.

白色预约面板用灰色细边、16px 圆角与轻阴影。会议名使用紧凑的 Cal Sans，回退到 Inter 或 Arial。时长与会议方式放入同一行次要信息，本地时间与 UTC 使用等宽数字。

| Surface | Visual treatment |
| --- | --- |
| City, date and time | The active city is a raised white pill on a gray track. The selected date and time have an inset black edge. Unavailable slots use gray fill and a visible Taken label. |
| Details and review | A red field edge accompanies the empty-name message. The expanded control has a double-weight edge. Two pale blocks show dates above bold times, including the next-day label. The receipt uses a read-only name and local date. |
| Controls | White outlined buttons shade on hover and darken when pressed. Use a blue focus ring and a minimum height of 44px. Only an enabled reservation is black. Inactive actions are gray. Amber distinguishes the armed conflict and the explanatory alert. |
| Layout | Display host, slots and guest in three columns. At 920px or less stack them, reduce panel padding and let times form a wrapping row. Keep simulation controls outside the booking panel. |

| 区域 | 视觉表现 |
| --- | --- |
| 城市、日期与时段 | 当前城市为灰底上的白色浮起胶囊。选中日期与时段用黑色内描边。不可用时段显示灰底及 Taken 字样。 |
| 详情与复核 | 空姓名提示配红色框线。已展开按钮加粗边框。两个浅灰块分别呈现日期、粗体时间和次日标记。预约回执保留只读姓名与本地日期。 |
| 控件 | 白底描边按钮悬停变浅灰、按下加深。焦点环为蓝色，按钮至少高 44px。仅可用的预约按钮为黑底，禁用态为灰底。模拟冲突开启时及冲突说明使用琥珀色。 |
| 布局 | 主持人、时段与受邀人分为三列。容器宽度不超过 920px 时改为单列，缩小内边距并让时段横向换行。模拟操作位于预约面板之外。 |

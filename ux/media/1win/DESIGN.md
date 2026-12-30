# 1win · Riverside live fixtures

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md) · [Styles](../../../examples/gallery/1win.css) · [Interaction rules](UX.md)

Use the reference's compact match rows, near-black #141415 canvas and stepped charcoal surfaces. Give the score the largest tabular numerals. Use Inter with Arial fallback, 800 weight for headings and 500 for observation times. A striped field with hand-drawn club shields anchors both views. These are fictional clubs.

采用参考中的紧凑赛程行、近黑 #141415 底色和分级炭灰表面。最大一组等宽数字用于比分。首选 Inter，后备 Arial，标题字重 800，更新时间字重 500。两版都以条纹球场和自绘的虚构球队盾徽为视觉中心。

| Surface | Visible states |
| --- | --- |
| Scoreboard | Frame the score with the two club initials and full team names. Pair a green dot with Live, amber with Last known. Keep the pitch number and match minute distinct from the feed timestamp. |
| Match rail | Dark rows show the venue, two stacked team scores and update time. Use a blue outline and navy fill for the selected fixture. Put the latest scorer in green text. Give the followed match one full row with compact results below. |
| Actions | Fill refresh, replay and reconnect in #00b24b with near-black ink. Follow uses a deep blue fill and All fixtures a light blue outline. Sort, feed simulation and Matchday use charcoal. Mute disabled controls, brighten the hover border, darken presses and use a white keyboard ring. |
| Timeline | Align minute, scorer and running score. An empty timeline has a single text row. Show delayed reports or an interrupted feed in a blue-edged note. Offline Matchday uses a dark dialog over a dimmed board. |
| Narrow widths | Below 768 px stack the timeline after the fixtures and place shields above names. At 420 px or less move each update and timestamp below both teams. Keep 44 px minimum targets. |

| 区域 | 视觉状态 |
| --- | --- |
| 比分牌 | 比分两侧放队名全称和带首字母的盾徽。直播用绿点加文字，最后已知状态用琥珀点加文字。球场号和比赛分钟与数据更新时间分开显示。 |
| 赛程行 | 深色行内放场地、上下两队比分和时间。选中行用蓝色描边和深蓝底。绿色文字标明最近进球队。关注时保留一条完整赛程，其他结果紧凑排列在下方。 |
| 操作 | 刷新、重放和重连用 #00b24b 绿底近黑字。关注用深蓝底，返回全部用浅蓝描边。排序、模拟断线和比赛说明用炭灰色。禁用减弱，悬停边框变亮，按下变暗，键盘焦点用白色外环。 |
| 进球记录 | 分钟、进球队与累计比分对齐。暂无进球时用一行文字。蓝边提示显示迟到消息或数据中断。离线比赛说明采用深色弹窗和暗色遮罩。 |
| 窄屏 | 低于 768 像素时进球记录移至赛程下方，盾徽放在队名上方。宽度不超过 420 像素时更新时间和事件另起一行。触控目标至少高 44 像素。 |

# Spotify · Evening walk

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md) · [Styles](../../../examples/gallery/spotify.css) · [Interaction rules](UX.md)

Layer #121212, #181818 and black surfaces with bold SpotifyMixUI headings and Arial fallback. Three original geometric covers supply color. Use #1ed760 for the next entry, circular transport, elapsed preview and checked simulation.

使用 #121212、#181818 和黑色分层。SpotifyMixUI 粗体标题以 Arial 为后备。三张原创几何封面提供色彩，#1ed760 用于下一首、圆形播放按钮、试听进度和已选模拟项。

| Surface | Visible states |
| --- | --- |
| Player | Keep a small cover, track, elapsed position and state text beside the play or pause symbol. The compact view hides the large artwork and names the current track. Distinguish an ended queue and unavailable preview in text. |
| Queue | Use a green next label, named move pills, and a separate undo control. A second Echo entry has the same art and a copy label. Keep move results and failures near the list. |
| Input | Keep a 44 px minimum control height. Underline on hover, invert the fill on press and outline focus in white. Mute disabled buttons. Show the offline session in a raised charcoal dialog. |
| Layout | Give the player a separate row below the scrolling list. Stack the cover above the queue at 820 px and widen move actions at 510 px. At heights of 500 px or less, use page scrolling to keep every control reachable. |

| 区域 | 视觉状态 |
| --- | --- |
| 播放器 | 播放与暂停图标旁保留小封面、曲名、时间及状态。紧凑视图隐藏大封面，标明当前曲目。队列结束和试听不可用分别显示文字。 |
| 队列 | 下一首标绿，移动按钮含曲名，另设撤销操作。第二个 Echo 条目共用封面并有副本标记。移动结果和失败说明靠近列表。 |
| 输入 | 控件至少高 44 像素。悬停加下划线，按下反色，焦点用白色描边。禁用按钮减淡。离线说明显示在深灰弹窗中。 |
| 布局 | 播放栏独立占据滚动列表下方一行。宽度不超过 820 像素时封面移至队列上方，510 像素及以下移动按钮占满行宽。高度不超过 500 像素时改为整页滚动，确保操作可达。 |

# Uber · Central Station pickup

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md) · [Styles](../../../examples/gallery/uber.css) · [Interaction rules](UX.md)

Use a black masthead and a geometric sans-serif heading on white. Align the station address with the pickup choices beside a 4:3 schematic map. The map is original artwork for a fictional station.

黑色页眉和白底几何无衬线标题。车站地址与入口选择对齐，旁边放置 4:3 示意图。地图为虚构车站的原创插图。

| Surface | Visible states |
| --- | --- |
| Gates | Outline the white map pins in black. The active pin is black with a white letter. Its matching black pill shows a check. Keep both choices the same height. |
| Search | Use a light gray field with a visible label, dark placeholder and a Clear pill for nonempty text. Print match counts or recovery text below the results. |
| Note and review | Keep the note and map in the same space. The note uses a large sentence on soft gray. Put the gate change in bold in a white dialog over a dark scrim. Use the same shell for offline location details. |
| Actions | Black primary, gray secondary, underlined hover, inset pressed edge and offset blue focus. Use dark gray type on a pale surface when disabled. Place confirmed status outside the controls. Stack at 840 px. Keep a 44 px minimum target and compact gate labels through 420 px. Stack the options at 304 px. |

| 区域 | 视觉状态 |
| --- | --- |
| 入口 | 白色图钉用黑色描边，当前图钉为黑底白字，对应的黑色胶囊带勾。两个入口按钮等高。 |
| 搜索 | 浅灰输入框配可见标签、深色占位文字和非空时的清除按钮。结果下方显示匹配数量或恢复提示。 |
| 说明与复核 | 地图和接车说明占用同一区域。说明在柔灰底上用大号文字。白色弹窗内加粗显示入口变化，背后提供暗色遮罩。离线地点详情沿用同一外观。 |
| 操作 | 主要按钮为黑色，次要为灰色。悬停加下划线，按下有内描边，焦点为外移蓝框。禁用时浅底深灰字。确认状态独立于控件。840 像素及以下单列排列，420 像素及以下入口标签紧凑显示，目标至少高 44 像素。304 像素及以下入口选项纵向排列。 |

# Jobright · Portland design jobs

[Upstream reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md) · [Interaction rules](UX.md) · [Styles](../../../examples/gallery/jobright.css) · [Controls test](../../../tests/jobright.mjs)

The reference supplies the mint and black bands, contrasting pill actions, condensed headings, rounded cards and match rings. Both local versions use those cues. The Portland bridge, employer marks, filters, fit evidence and recovery states are original to this sample.

两版沿用薄荷色和黑色分区、胶囊按钮、窄体标题、圆角卡片与匹配环。波特兰桥梁插图、公司图标、筛选菜单和恢复状态由本示例设计。

## Page hierarchy · 页面层级

Keep the three personal lists above the saved search. Place the skyline to the right of the title on a warm `#ecffe0` background. Use `#00f0a0` for the logo, ring and portfolio button. Keep the count on black, the job cards white and the primary card action black. Use Titillium Web and Inter where available, with local narrow and system sans fallbacks.

顶部显示三个个人列表。浅薄荷色搜索区右侧为城市插图，黑色横条内显示职位数量与作品匹配入口。白色卡片用一个小圆角和三个大圆角，黑底白字突出职位详情。

## Visual states · 控件状态

| Element | Cues |
| --- | --- |
| Lists | The current list has a mint background and bolder text. Saved and Hidden show counts. Keep the list names visible on a second line at 790 px and below. |
| Work model and level | The closed white pill shows the choice and down arrow. The open pill has a black border and an up arrow. Below it, use a rounded white panel with 6 px padding, soft shadow and 44 px rows. Mark the selected row with mint fill and a check. A separate inset outline identifies keyboard focus. Align the second panel to the right on phones. |
| Schedule | The unselected filter has an empty outlined square. When selected, show a check on a bright mint pill. An active search shows an underlined clear action. |
| Evidence | Use a mint action on black, switching to white when open. In each card, put the skill beside a sparkle and keep the schedule in words. The expanded pale panel separates the named project, observed work, missing evidence and schedule. |
| Job | Keep the percentage inside the ring. Give the company mark, role and employer priority. Use a pale neutral inset for details. The disclosure arrow flips and the label changes to Close job. |
| Save and dismiss | Save has an outlined bookmark. Saved uses a filled bookmark, mint tint and changed label. Dismiss is a separate text action with an × where space permits. In Hidden, show Restore instead. |
| Feedback | Keep the latest company and recovery action in a sticky mint notice. A failed dismissal stays in its card with an outlined warm message and Retry. Name the cause in empty lists and place the recovery button below. |
| Preferences | The stand-alone brief uses a white rounded dialog over a dim backdrop and a black return pill. The gallery retains its shared reference view. |

展开菜单时，勾号标记当前选项，焦点描边标记键盘位置。匹配环保留百分比，工作安排和缺失证据用文字说明。收藏改变书签和文字。隐藏后显示公司与恢复操作，失败时在原卡片内显示重试入口。

## Density and focus · 密度与焦点

Use a neutral hover fill, darker pressed fill and independent green keyboard outline. On black, use a white outline. At 990 px and below, place actions below the role. At 575 px and below, put the two menus on one row and the schedule toggle on its own row. Keep at least 44 px of target height. At 375 px and below remove decorative icons before shortening labels.

窄屏先将操作移到职位内容下方，再把通勤限制独立成行。触控高度至少 44 像素。空间不足时先去掉装饰图标，保留操作文字。

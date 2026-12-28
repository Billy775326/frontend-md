# GitHub · Issue discussion

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md) · [Timeline styles](../../../examples/gallery/github.css) · [Reading and return](UX.md)

Frame the issue with two vertical rules at a maximum width of 1184 px. Place the heading and resolved status over a faint 48 px grid. Keep the masthead black and the issue body on a single uninterrupted reading surface. Align initials along one hairline and use the same text column for the question, code change and verification. Use a monospace for comment numbers, IDs and the code fragment.

问题区域由两条垂直细线界定，最大宽度 1184 像素。标题和已解决状态叠在浅色方格上。黑色页首下方保持连续阅读区，头像沿一条时间线排列。问题、代码改动和验证结论左侧对齐。评论编号、任务编号和代码使用等宽字体。

## Thread states · 讨论状态

| Surface | Appearance |
| --- | --- |
| Issue details | Use a dark outlined control on the black masthead. The standalone dialog places issue metadata and the return button on one surface over a dimmed page. |
| Resolved question | Pair the check with a Resolved label. A saturated green button shows the hidden reply count. Use an outlined green collapse action when the two replies are visible. |
| Shared references | Use a shallow strip above the timeline. Set the live jump in a neutral button and the archived link as underlined text. Once opened, put the return button beside the linked reply. |
| Linked reply | Align Jo’s initial with the other avatars. Give only her comment a green wash, leading rule and explicit Linked reply label. Keep Mira’s question and Eli’s edit in place above it. |
| Removed reply | The parent has a short inset explaining which comment was removed. Show Dismiss notice beside the explanation. Leave other replies unmarked. |
| Reproduction | Expand the list under Jo’s evidence. Pair the checked filter with its result count. Each row has an ID, title and text status. The details dialog names the task and its ID. Outline the returning row inside its edges and show its position below the list. |
| Other discussion | Keep the layout question on the same line of avatars. Give its separate disclosure a neutral button and a small inset for the reply. |

已解决标签带对勾，绿色按钮显示折叠回复数，展开后改为描边。增强版在时间线上方集中放置分享入口。只有命中的回复使用浅绿底、侧线与文字标记，返回按钮紧邻该回复。已删除目标在父问题内显示说明与关闭操作。复现区域显示筛选状态、结果数、任务编号及状态。关闭详情后在原行内部描边，列表下方标明当前位置。其他话题保留独立的展开入口。

## Contrast and width · 明暗与宽度

Use white, #1f2328 ink and #0055d5 links for the light issue. In system dark mode use a black canvas, #f0f6fc ink and #a2daff links. Carry the palette into inputs and dialogs. Hover changes fill and edge contrast. A green tint marks expanded controls. Keyboard focus uses a separate blue outline. Keep buttons and the filter label at least 44 px high.

At 680 px and below reduce the avatar gutter, put comment numbers on a second line and give the task status its own line beneath the title. Keep a single page scroll and fit dialogs within the viewport.

浅色模式使用白底深色字、蓝色链接，系统暗色模式切换为黑底浅色字和淡蓝链接，输入框和弹窗随之变化。悬停调整边框和底色，展开用绿色提示，键盘焦点单独以蓝色描边。按钮和筛选标签高度至少 44 像素。宽度不超过 680 像素时缩小头像栏，评论号和任务状态各自另起一行。保持整页滚动。

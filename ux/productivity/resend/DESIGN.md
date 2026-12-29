# Resend · Delivery events

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md) · [Styles](../../../examples/gallery/resend.css) · [Interaction rules](UX.md)

This local interpretation sets a single serif headline over a black canvas. Keep the 16 px sans-serif record text off-white. Use muted 14 px monospace for UTC times and identifiers. The 1160 px content column holds two near-black panels with hairline dividers. Keep the same header, type scale and recipients in both editions.

本例以黑色为底，用衬线大标题区分邮件主题区和下方记录。正文用 16 px 近白无衬线字，UTC 时间和投递编号用 14 px 灰色等宽字。内容区最宽 1160 px，两块近黑面板用细线分隔记录。两版保持相同的页头、字号层级和收件人布局。

| Surface | Visible states |
| --- | --- |
| Retry, check and delivery replay | The principal action has a near-white fill and black label. Receipt replay, trace, return, details and simulation controls use dark fills with a gray edge. Use a 44 px minimum height and 9 px corners. |
| Preview and history | The closed preview has a dark outline button. The expanded button, pressed acknowledgment control and selected filter have a lighter charcoal fill with a pale edge. Put the open list on an inset #161619 surface. In trace view replace the filter strip with the attempt heading and return control. |
| Status and feedback | Pair each address with a status word above its attempt count. Use orange for Bounced, amber with distinct text for Unknown and Queued, mint for Delivered. Keep duplicate notices in text below the action. |
| Input and details | Hover adds an outer gray ring, press an inset stroke, keyboard focus a separate amber outline. The standalone details dialog has a fine edge and a dim backdrop. |
| Narrow containers | At 930 px stack recipients above history. At 460 px place each status below the address and each time above its event. Let button groups wrap without clipping identifiers. |

| 区域 | 视觉状态 |
| --- | --- |
| 重试、核查与重放投递 | 主操作用近白底黑字。回执重放、追踪、返回、详情与模拟控件用深底灰边，最小高度 44 px，圆角 9 px。 |
| 名单和历史 | 收起时按钮用深色底和描边。展开、选中的回执模拟选项及筛选项用较亮的炭灰底和浅边。展开名单用 #161619 内嵌底色。追踪时在筛选区显示投递编号标题和返回按钮。 |
| 状态和反馈 | 地址旁显示状态词，下一行显示投递次数。退信用橙色，结果未知与排队中用琥珀色并配不同文字，已送达用薄荷绿。重复回执提示位于操作下方。 |
| 输入和详情 | 悬停用灰色外环，按下用内描边，键盘焦点用独立琥珀色轮廓。独立页详情弹窗用细边和暗色遮罩。 |
| 窄容器 | 930 px 及以下按收件人、历史记录的顺序纵排。460 px 及以下状态移至地址下方，时间置于事件上方。按钮组换行，编号完整显示。 |

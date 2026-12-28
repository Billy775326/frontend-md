# Superhuman · Finance inbox

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md) · [Mailbox styles](../../../examples/gallery/superhuman.css) · [Archive and recovery](UX.md)

Use an indigo sky (#1b1938) with a violet wash, a white wordmark and an original paper plane at the right edge. Adapt the editorial hero to a working inbox with a 42–64 px title, then switch to warm ink (#292827) on white. Keep the reading column inside a 1024 px measure. Prefer Super Sans VF with a system sans fallback.

靛蓝色页首叠加紫色天光，左侧保留白色字标，右侧用纸飞机呼应邮件场景。标题为 42 至 64 像素。白色阅读区使用暖黑色正文，内容总宽不超过 1024 像素。优先使用 Super Sans VF，缺失时采用系统无衬线字体。

## Control states · 控件状态

| Surface | Appearance |
| --- | --- |
| Guide | A pale violet capsule in the dark header. In the standalone page a white dialog appears over a dim backdrop with an indigo return button. The gallery uses the shared reference reader. |
| Mailbox | Show one selected white tab on a warm gray track. All mail replaces the filter with the sender and a return action. Keep the count beside the list heading even at zero. |
| Message | Use a lilac fill and a fine border for the active row. Label unread, read and archived states in words. Align sender and time above the subject and invoice ID. |
| Invoice | A warm white inset shows ID, amount and an outlined View invoice button. Expanded content adds a divider, service, due date and Hide invoice label. |
| Archive and undo | Use indigo with white lettering and 8 px corners for Archive. Show a keycap when the shortcut is available. The base receipt is neutral. The enhanced receipt uses deep teal (#0e3030), the return filter and a white undo button. Leave both controls out when they have no target. |
| Feedback | The empty reader keeps the checkmark and heading. In the enhanced view add the matching invoice details. Use pale green for restored mail. A warm red warning names the failed operation. The armed simulator changes both fill and label. |

| 区域 | 视觉表现 |
| --- | --- |
| 指南 | 深色页首使用淡紫胶囊按钮。独立版的白色对话框带遮罩和靛蓝返回按钮，图库沿用共用阅读页。 |
| 邮箱 | 暖灰底上使用白色选中项。全部邮件视图将筛选区替换为发件人和返回操作，数量为零时仍显示计数。 |
| 邮件 | 当前行使用浅紫底和细边框。发件人和时间对齐，下方显示主题、编号和文字标出的已读、未读及归档状态。 |
| 发票 | 暖白底展示编号、金额和描边按钮。展开后增加分隔线、服务与到期日，按钮改为收起。 |
| 归档与撤销 | 靛蓝归档按钮用白字和 8 像素圆角，支持快捷键时展示键帽。基础回执为中性色，增强回执为深青色，列出恢复筛选条件并提供白色撤销按钮。无操作对象时隐藏相应按钮。 |
| 反馈 | 空阅读区保留对勾和标题，增强版增加匹配发票的信息。恢复成功用浅绿底，失败用暖红底并指明操作，模拟开关启用时同步改变底色和文字。 |

At 760 px and below, stack the list above the message. Below 401 px, compact the wordmark and guide. Preserve 44 px button height, violet focus outlines on white and white outlines on indigo. Lighten secondary controls on hover and deepen the primary fill when pressed.

容器宽度不超过 760 像素时，列表移至正文上方。低于 401 像素时缩小字标和指南。保留至少 44 像素按钮高度，白底使用紫色焦点框，靛蓝底使用白色。次要按钮悬停时提亮，主要按钮按下时加深。

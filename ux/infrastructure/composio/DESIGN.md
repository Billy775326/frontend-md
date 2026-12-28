# Composio · Calendar access

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/composio/DESIGN.md) · [Styles](../../../examples/gallery/composio.css) · [Interaction rules](UX.md)

Use the four terminal panels from the visual reference to separate recipient, provider account, requested scope and current access. Place four #181818 panels inside a black frame with a single central blue glow on a #0f0f0f canvas. Use abcDiatype with system sans fallbacks and monospace for scope IDs and example responses.

沿用原设计的四块终端面板，依次显示接收方、服务商账号、申请范围与当前权限。近黑底色上使用黑色外框、深灰面板与中心蓝色光晕。正文优先使用 abcDiatype，缺失时回退系统无衬线字体，权限标识与示例响应使用等宽字体。

## Consent states · 授权状态

| Surface | Treatment |
| --- | --- |
| Controls | Primary actions use #0007cd, brighten on hover and darken to #0005a3 on press. Secondary actions lighten from charcoal. Use a cyan keyboard outline and 44 px minimum targets. |
| Scope | Keep the provider identifier visible when collapsed. An expanded blue-edged button precedes a dark preview with example times and excluded fields. |
| Current access | Pair every status with text. Awaiting consent and Disconnected use white, unknown uses amber and Connected uses green. The enhanced view aligns Read and Write with their effective values. |
| Dialog | Frame the account, recipient and decision on a charcoal surface over a dim backdrop. Keep the local interruption control below a divider. Use a red outline for final revocation. Access details uses the shared gallery reader or a standalone dark dialog. |

| 区域 | 表现 |
| --- | --- |
| 控件 | 主操作使用深蓝色，悬停提亮、按下加深。次操作使用逐步提亮的炭灰底。键盘焦点为青色外框，控件高度至少 44 像素。 |
| 权限 | 收起时保留权限标识，展开后按钮带蓝边，下方深色预览展示示例时段与排除字段。 |
| 当前权限 | 状态均有文字。等待与未连接为白色，未知为琥珀色，已连接为绿色。增强版逐行对齐读写权限与实际值。 |
| 弹窗 | 遮罩上的深灰面板标明账号、接收方与操作。模拟回调中断的按钮位于分隔线下，最终撤销按钮使用红色描边。说明页使用图库共用阅读页或独立版深色弹窗。 |

At 740 px and below, stack the four panels in reading order. At 540 px and below, stack actions. Keep short dialogs scrollable within the viewport.

容器不超过 740 像素时四块面板按阅读顺序堆叠，不超过 540 像素时操作纵排。可用高度不足时允许弹窗内部滚动。

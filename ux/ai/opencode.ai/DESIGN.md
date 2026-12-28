# OpenCode AI · Command reference

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md) · [Styles](../../../examples/gallery/opencode.ai.css) · [Interaction and acceptance](UX.md)

Use Berkeley Mono where installed, falling back to the system monospace stack. Set 15 px body text and 14 px controls in dark ink on #fdfcfc. Center a 960 px manual inside the wider terminal frame. The block lettering is drawn from a local pixel grid. Keep the page flat with hairline dividers and 4 px corners. These control treatments apply to this example.

优先使用 Berkeley Mono，缺失时使用系统等宽字体。暖白底、深色墨迹，正文 15 像素，控件 14 像素。正文宽度上限 960 像素，黑色终端略宽。像素字标按本地网格绘制，分区使用细线和 4 像素圆角。

## Control states · 控件状态

| Element | Visible states |
| --- | --- |
| Options | The header action uses a bracketed question mark. Hover adds a pale surface. The offline dialog has a dark backdrop, light paper and a dark close button. The gallery uses its shared reference view. |
| Transcript | Use white monospace for the command and lighter grey for the prompt and returned value. Give the command its own selectable area. Selected text reverses to black on white. The command-only view removes the prompt and output, retains indentation and shows a line count. |
| Copy | Keep a paper-white button in the dark terminal. Hover darkens the fill, press darkens it further. Pending, copied and manual-copy messages appear below the button in white. |
| Format and line breaks | Use two distinct groups. The selected option has bold dark text and a 2 px underline. Other choices use muted text. Hover fills the background. Keep the transcript switch outlined and separate. |
| Argument and line break help | Use [+] for closed and [-] for open. Underline on hover. The active argument explanation sits on pale grey with a dark left rule, an output description and the actual sample value. The line break note expands beneath its heading. |
| Paste comparison | The empty textarea contains a brief prompt. Preserve monospace indentation in the filled state. Pair a dark Compare text action with an outlined Clear action. Show an exact match or correction in bold just below them. |
| Keyboard | Keep an independent 2 px focus outline 3 px from the control. Use white in the terminal and dark ink on paper. Maintain 44 px targets. |

提示符、命令和输出分层显示。命令选区使用反色，复制中的提示、成功回执和手动复制说明紧跟复制按钮。格式和行数分别使用粗体加下划线标记已选项。参数及换行说明使用方括号加减号区分开合。粘贴框保留缩进，核对结果用粗体就近显示。焦点描边在终端内为白色，在纸面上为深色。

## Narrow layouts · 窄屏

At 760 px or below, put the argument above its description. At 520 px or below, give each choice group, Copy command and the transcript switch a full row. At 365 px or below, omit the decorative directory suffix in the masthead. Scroll long code locally and retain the original line breaks.

宽度不超过 760 像素时参数说明改为上下排列。520 像素及以下，两个选项组、复制和显示切换各占一行。365 像素及以下，省略页头目录后缀。长命令只在局部滚动并保持原换行。

# Ollama · Local installation

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md) · [Styles](../../../examples/gallery/ollama.css) · [Interaction and acceptance](UX.md)

Center the line drawing, rounded heading and platform switch on white. Set the terminal and comparison form flush left in the same 672 px column. Use the system sans-serif at 15–16 px, rounded display type at 36 px and monospace for both commands and output. Only the three decorative terminal dots use color. These local choices apply to the practice page.

白底居中放置线描羊驼、圆体标题和平台切换控件。下方终端和核对表单沿同一列左对齐。命令和输出使用等宽字体，只有终端的三个装饰圆点使用彩色。

## Control states · 控件状态

| Element | Visual treatment |
| --- | --- |
| Platform | A black pill with white text marks the current system on a pale track. Other options retain dark labels. Leave space for an independent 2 px focus ring. |
| Commands | Keep the install command on a grey pill and the version command inside a thin bordered terminal. Align Copy on the right. Show confirmation or a manual copy instruction below the corresponding line. Keep selected text legible with the system highlight. |
| Buttons and links | White controls turn light grey on hover and darken on press. Black actions lift to charcoal on hover and lighter charcoal on press. Show a dark outline with a 3 px gap for keyboard focus. Keep touch targets at least 44 px high. |
| Sample picker | The closed pill shows the sample name or Custom output and a down chevron. The open trigger has a dark edge and an up chevron. Align the white list with its right edge above or below the field. Use 12 px corners and a fine grey border. The chosen row has a pale fill and tick. An inset outline marks keyboard focus independently. |
| Output and result | The text area has a grey border, a monospace placeholder when empty and a separate focus ring. Under the black check button, show a bold result and supporting text. Put the expected and reported versions together for a mismatch. For missing, empty or unreadable output keep the corrective text visible beside the input area. |
| Help | Use a disclosure triangle for the managed computer question and underline the summary on hover. The open answer sits directly below. Installation notes use the shared gallery brief or a white dialog on a dim backdrop in the standalone files. |

平台选中用黑底白字。安装和验版本命令的复制反馈分别紧跟各自命令。样例菜单展开时箭头朝上，选中行带勾，键盘焦点另有内描边。输入框和结果使用细灰边，结果标题加粗。版本不符时并列预期值与实际值。受管设备说明展开后在原位显示，独立页的安装说明用白色对话框。

## Narrow layouts · 窄屏

At 590 px and below, let the command wrap within its own area and give the check action a full row. Below 390 px keep the wordmark on one line, shorten Installation notes to Notes and use the copy icon with its accessible name. Below 355 px put the picker on a separate row. Allow the open list to scroll vertically when height is limited.

窄屏命令可换行，核对按钮占整行。低于 390 像素时保留完整品牌名并缩短页头操作文字，安装命令的复制按钮保留图标和无障碍名称。低于 355 像素时样例菜单独占一行，高度不足时列表内部滚动。

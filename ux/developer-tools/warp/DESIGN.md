# Warp · Command history

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md) · [Terminal styles](../../../examples/gallery/warp.css) · [Prompt behavior](UX.md)

Use warm charcoal (#2b2622) with a slightly lighter history block (#383330). Set controls in Inter or system sans and paths, commands and results in monospace. Reserve Instrument Serif italic or Georgia for the second word in the heading. Use 3 px corners and restrained off-white fills for primary actions.

暖炭灰色背景搭配较浅的历史命令块，控件使用 Inter 或系统无衬线，路径、命令和结果使用等宽字体。标题第二个单词用 Instrument Serif 斜体或 Georgia。主要按钮使用 3 像素圆角和米白色底。

## Command states · 命令状态

| Surface | Appearance |
| --- | --- |
| Session | Use a dark outlined button in the project bar. The standalone notes use a matching dark dialog, dim backdrop and light return action. The gallery uses the reference reader. |
| Blocks | Pair every result with the command and its directory. Keep the timestamped history above a separately numbered simulation block. Emphasize the last folder component and retain the full path. |
| Prompt | The idle block shows the current directory. The editor uses a darker input, amber prompt symbol, light text and visible command hints. A gold edge marks focus. Use a coral edge and correction text for invalid commands. |
| Directory check | Show origin and target in a warm inset. The expanded comparison adds two labeled paths and a switch. Mark a missing folder with warning text and a disabled dashed switch. |
| Review | Put the complete target and command together above separate cancel and run controls. After clearing, show a draft recovery action and the unchanged count. |
| Button states | Use a light fill for recall, review and simulation. Keep secondary actions dark. Lighten dark controls on hover and deepen their fill when pressed. A pale gold outer ring marks keyboard focus. |

| 区域 | 视觉表现 |
| --- | --- |
| 会话 | 项目栏使用深色描边按钮。独立版为深色对话框、遮罩和浅色返回操作，图库使用共用阅读页。 |
| 命令块 | 每次结果与对应命令和目录放在一起。带时间的历史记录在上方，最近一次模拟结果单独编号。加粗末级目录，保留完整路径。 |
| 提示行 | 空闲时显示当前目录。编辑区使用深色输入框、琥珀色提示符、浅色文字和可用命令提示。焦点为金色边缘，输入无效时使用珊瑚色边线与纠正文本。 |
| 目录核对 | 暖色内嵌区列出来源与目标。展开后分别标明两条路径和切换操作。目录缺失时给出文字警告，切换按钮禁用并显示虚线边框。 |
| 复核 | 完整目标和命令并列，取消与运行分开。清空后展示草稿恢复入口和不变的运行次数。 |
| 按钮 | 调回、复核和模拟运行使用浅色底，次要操作保持深色。深色按钮悬停提亮，按下加深，键盘焦点使用浅金外框。 |

At 600 px and below wrap paths and actions within each block, expand the recall button and keep touch targets at least 44 px high. Long command input scrolls within its field.

容器宽度不超过 600 像素时，路径与操作在命令块内换行，调回按钮占满整行。触控目标至少高 44 像素。长命令只在输入框内滚动。

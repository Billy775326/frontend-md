# Cursor · Review a typography patch

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cursor/DESIGN.md) · [Patch styles](../../../examples/gallery/cursor.css) · [Decision rules](UX.md)

Frame the file in one white editor with a 12 px radius, a fine #e6e5e0 edge and no shadow. Keep the canvas warm cream (#f7f7f4) and the type near black (#26251e). Use regular weight and tight tracking for the editorial headline. Reserve blue, lavender and ocher dots for the three labeled activity stages. Use a monospaced face for file contents and calculations.

暖白底上放置一个白色编辑器，圆角 12 像素，细边框，无阴影。标题采用常规字重和紧凑字距。蓝、淡紫、赭黄圆点只用于标有文字的进度时间线。文件内容与换算数值使用等宽字体。

## File and decisions · 文件与决策

| Surface | Appearance |
| --- | --- |
| File outline | Use a quiet text button beside the dark download action. In the standalone edition the outline opens over a dimmed page in a white dialog with a dark return button. |
| Pending hunk | Align the line number, sign and code in separate columns. Use a minus on pale rose for a removal and a plus on pale mint for its replacement. Keep the unchanged export line muted. |
| Decision | Place the state opposite the hunk name. Replace the pair with a single unmarked working line after acceptance or rejection. Undo uses a white button. On rejection show the retained value, a muted unavailable accept action and a separate reopen button. |
| Stale edit | Keep the old diff visible. Put the new local value in a dark rose alert and give Refresh size diff the orange action slot. The working file below shows the local value. |
| Unit comparison | In the enhanced edition use a low-contrast inset after the unit diff. Align the font slider with two tracks. Draw the scaling width in ink above the shorter fixed width and print both pixel measurements. Keep the current unit visible beside Working file. |
| Inspector | Set the open trigger on a deeper neutral fill and label it Hide file. Put the wrapped source beneath the working value with a rule above and a short download note below. |

行号和增删符号分列，删除行浅红、增加行浅绿。采纳或拒绝后显示一行实际源码，决定写在块标题右侧。拒绝后采纳按钮置灰，另设重新打开入口。本地值变化时保留旧差异，用深红文字显示新值，橙色主按钮改为刷新。增强版的字号滑块与两条实际宽度标尺并排，列出两种单位的像素值。文件展开后保留当前值和收起入口。

## Interaction states · 交互状态

Use orange #f54e00 for the size action. The dark label preserves contrast at 14 px. Lighten orange on hover and darken it with white text on press. Give secondary actions a thin border and progressively deeper cream fills on hover and press. Keep keyboard focus separate with a 2 px ink outline and 3 px gap. Reserve 44 px of height for buttons and the native range control. Its thumb location and numeric label convey the selected font size.

橙色主按钮采用深色字，悬停变亮，按下时改为深橙白字。次操作通过细描边和加深的浅色底表示状态。键盘焦点为独立的深色轮廓，按钮与原生滑块至少高 44 像素。滑块位置和数值共同表示字号。

At 780 px and below stack the slider, measurements and interpretation. Let code wrap after the gutter. At 510 px and below put the download on its own row and give the slider the full inset width. Preserve legibility of the 240 px measurement at a 320 px viewport.

宽度不超过 780 像素时，滑块、标尺和结论上下排列。代码在行号栏右侧折行。到 510 像素时下载另起一行，滑块占满内框。在 320 像素宽度下仍应完整显示 240 像素标尺。

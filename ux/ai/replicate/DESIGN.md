# Replicate · Reproduce a run

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md) · [Styles](../../../examples/gallery/replicate.css) · [Interaction and acceptance](UX.md)

Use #f9f7f3 paper, #202020 ink and generous spacing around a large, tightly tracked heading. Set the display in rb-freigeist-neue if installed, with Arial as fallback. Keep model names, seeds and JSON in monospace. The [local canvas renderer](../../../examples/gallery/replicate.js) draws layered ridges, a sun and a forest from the selected seed. The orange primary action and the landscape carry the color.

使用暖白纸面和深色文字。大标题收紧字距，模型、种子和 JSON 使用等宽字体。两版共用同一套本地绘制的山景，橙色仅强调运行操作。

## Control states · 控件状态

| Element | Treatment |
| --- | --- |
| Run details | White outlined pill on paper. Use the gallery brief or a pale standalone dialog with a dim backdrop and a dark return action. |
| Output | A 4:3 or square preview has 16 px corners. Place the run ID, seed, PNG link and bone-colored parameter block below the image. When a second result is available, put the two run choices above the image. Mark the selected run or crop with white on dark ink. |
| Seed | The field uses 17 px monospace and a thin outline. Pair it with a white preset or revert button. Keep the valid range visible. A dark rust outline and adjacent error text mark invalid input. Retain a separate blue focus ring. |
| Prediction | Set the pending seed or crop in monospace. Use an orange pill for Run model. Hover deepens the orange and press uses #c01f00. Disabled run and draft-copy controls use muted paper and readable grey labels. Show completion or retry feedback directly below Run model. |
| Comparison | Keep the original run number beside the toggle. The closed state shows Diff parameters. The open state shows Close diff and a dark code block. Prefix old and new values with minus and plus. Show No changes in the same area when equal. |
| Copy and download | Align copy controls with the corresponding block title. Keep the two JSON blocks and receipts separate. On denial keep the selectable text and manual instructions in the same block. Underline the download link on hover. |
| Focus and press | Use 44 px minimum targets, a 3 px blue keyboard outline and a 3 px gap. Outlined buttons gain a darker edge on hover and deeper paper fill on press. |

输出图保留原比例。运行编号、种子、下载和快照紧贴成图，当前结果和裁剪比例用黑底白字标记。输入无效时显示深锈色边框和就近错误文字。主操作与草稿复制使用灰色禁用态。差异展开后用深底代码区和加减号标明新旧值。两处复制分别显示反馈，键盘焦点单独描边。

## Narrow layouts · 窄屏

Below 1024 px stack the entire output column before the next prediction. Keep the image and its generating inputs together. At 550 px and below reduce the heading and code sizes, omit the header path and wrap action groups without clipping the run ID.

低于 1024 像素时先显示完整输出和快照，再显示草稿。宽度不超过 550 像素时缩小标题与代码，隐藏页头路径，操作组可换行，保留运行编号。

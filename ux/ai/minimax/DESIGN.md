# MiniMax · Aurora model library

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md) · [Local styles](../../../examples/gallery/minimax.css) · [Behavior and acceptance](UX.md)

The library combines the reference's colorful model family cards with its white documentation tables. The artwork and the control states below are local designs for the Aurora camera launch. The example uses fictional capabilities.

选型页沿用上游的彩色产品卡和白底参数表。以下图形和状态为相机发布项目的本地设计，模型能力取自模拟记录。

## Composition · 视觉层级

Use a white canvas, near-black #0a0a0a type and #5d5e65 secondary text. Set DM Sans with Inter, Helvetica Neue and Arial fallbacks. The centered title reaches 80 px at 1.1 line height. Use a 32 px section title, 18 px model names and 14–15 px controls and cell values. Pair 32 px product corners with 16 px comparison corners. Keep buttons pill-shaped and at least 44 px tall.

The blue video card shows stacked frames. Coral curves represent text, magenta rings represent music, and an orange and violet waveform represents speech. Each card includes a written name and deliverable. Keep these colors out of the action buttons.

白底黑字，标题居中。视频用蓝色叠帧，文本用珊瑚色曲线，音乐用品红色环形线条，语音用橙紫波形。名称与交付物常显。产品卡使用 32 像素圆角，参数区使用 16 像素圆角。

## Control states · 控件状态

| Surface | Visible states |
| --- | --- |
| Output family | The current card has a dark outer ring, a white gap and a solid check disc. Other cards carry an outlined arrow. Hover enlarges only the artwork. Press contracts it. Keyboard focus adds a separate blue outline. |
| Actions | Primary actions have black fill and white type. Secondary controls have white fill and a fine border. Hover deepens the edge or dark fill. Press turns charcoal. Disabled review buttons have a grey fill and a written reason in the same row. |
| Requirements | A white dialog sits above a dim backdrop. The numeric field shows units, limits and its current value. Format and ratio choices stay visible as pill groups. Black fill identifies the chosen value. Blue outlines identify focus. An invalid field has a red edge and adjacent error text. |
| Comparison | Light grey headings align with the two white rows. Show the input below each model name and ratios below formats. Pair green availability or brown exclusions with explicit words. The repair action occupies the affected row. |
| Timing | A black pill marks the open timeline. Use equal grey tracks, black capacity bars and a blue target line with a white edge. The shared axis starts at zero and ends at the longest model or the request, whichever is greater. Place signed differences in words at the end of each track. |
| Trial | The empty dialog gives a next step. Review shows the model and settings above an editable direction. The saved view has a success title, the exact direction and a black download pill. The header shows the saved count. |
| Brief | The standalone page uses a white reading dialog with a dark return pill. The gallery retains its shared reference view. |

已选、按下和键盘焦点分别显示。时间轴按同一比例展示上限与目标，行末用文字标明余量或缺口。不兼容项保留原因，表单错误靠近输入框。所有检查与保存均在本地即时完成，无远程加载状态。

## Narrow layouts · 窄屏

Below 1024 px only the family strip scrolls horizontally. Show the edge of the next card when space permits. Below 768 px each model keeps its name, input, labeled capabilities, decision and action together. Keep the two timing tracks visible at the same scale. At 320 px the title is 32 px and the brief and trial controls remain on the first line. The dialog scrolls within short viewports.

窄屏仅让产品卡区横向滚动。参数表按模型重排，时长、格式、限制和操作仍在同一区域。短屏弹窗内部可滚动。

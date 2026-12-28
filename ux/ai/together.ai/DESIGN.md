# Together AI · Capacity planner

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md) · [Planner styles](../../../examples/gallery/together.ai.css) · [Behavior and checks](UX.md)

Pair the near-black #010120 introduction with a white calculation sheet. Give the right half of the introduction to the [original ribbon drawing](../../../examples/gallery/together.ai.js). Reserve orange, magenta and periwinkle for its strands. Set the heading in The Future, Inter or a system sans at 40–64 px with tight tracking. Use a monospace face for controls, capacity labels and the traffic key. Keep the muted text dark enough to read on white.

首屏左侧是紧凑的无衬线标题，右侧在深蓝黑底上绘制橙、洋红、淡紫三色波纹。下方白底估算表用细线分区，控件、进程数和图例使用等宽字。三色渐变只用于首屏图形。

## Control states · 控件状态

| Element | Visible treatment |
| --- | --- |
| Workload | Mint action in the dark header. In standalone files the open brief is a white dialog with three labeled paragraphs, dim backdrop and dark return button. In the gallery, use the shared reader with its selected entry and expanded text. |
| Rate | Show the per-minute unit in the permanent label above a bordered field. Darken the edge on hover. For missing or malformed input use a warm tint, red border and a corrective line. Keep incoming traffic legible and replace the projection area with a paused message. |
| Comparison | Use matching columns with the worker count above each rate and its time unit. Both tracks have the same width and origin. Use gray for the baseline and black for the scenario. |
| Demand | In the enhanced view mark demand on each track with a thin vertical line edged in white. Name the marker in the mint strip. Show the shortfall, spare capacity or exact match in bold and the baseline difference in regular type. |
| Actions | A black primary action and white outlined secondary actions have 4 px corners and targets at least 44 px high. Hover shifts to pale lavender and pressing deepens the fill. Use a violet focus outline on white and a pale one on navy. Disabled actions are gray with muted ink. The unit action names the other unit. Current units remain on the values. |

工作负载入口为薄荷色。离线版展开白色说明弹窗，图库使用共享阅读页。速率输入框上方常显分钟口径，错误时显示红边、浅底和纠正提示，估算区显示暂停说明。灰色基线和黑色方案等宽同标尺。体验版以竖线标出需求，在浅色条中分开显示供需差额和相对基线的变化。主操作黑底，次操作描边，悬停、按下由浅紫逐步加深，键盘焦点有独立外框，禁用按钮灰显。

## Narrow layouts · 窄屏

Cap content at 1280 px. At 740 px and below, use 16 px side margins, move the ribbon above the title, and stack baseline before scenario. Keep every unit attached to its figure and give scenario actions separate rows.

内容最宽 1280 像素。宽度不超过 740 像素时，两侧各留 16 像素，波纹上移至标题上方，先显示基线再显示方案。数字与单位成组，方案操作各占一行。

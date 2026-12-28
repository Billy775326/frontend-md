# Midjourney · Alpine light

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md) · [Proof styles](../../../examples/gallery/midjourney.css) · [Interaction and acceptance](UX.md)

The print review uses the light image workspace. Keep the indigo landing artwork outside the proof area. Use a neutral #fafafa canvas, #2e3038 type, #626777 secondary text and DM Sans with an Arial fallback. The two pictures share a 2 px seam and 12 px outer corners. Place the name and seed on the paper above each picture. Reserve the image itself for the optional guide and comparison handle.

印刷选片使用浅色工作区。候选图与参考图之间只留 2 像素，名称和种子排在画面外。除构图辅助线和对照滑杆外，保留完整的画面。

## Visible states · 控件状态

| Element | Appearance |
| --- | --- |
| Navigation | A flat 160 px rail holds a 44 px panel button at the same left edge in both widths. The 64 px rail retains the outline icons. A pale coral tile marks the current view. A vermilion dot accompanies a saved pick in the full rail. |
| Variation | Both thumbnails stay visible. The selected one sits on a raised white pill inside the grey track. A locked reference has a small outline padlock. |
| Framing | The closed pill shows the current ratio. The open pill darkens and reverses its chevron. The white floating list presents a ratio and a second line describing its crop. A tick and coral fill mark selection independently of the focus outline. |
| Magnification | The fit view shows a magnifier. A frame at 170% has a grab cursor, a closed hand during drag and a white inner keyboard outline. Fit uses four corner marks. Independent controls sit with their own labels. Linked controls share one toolbar and one readout. |
| Guide and overlay | Selected tools use deep coral on blush. A broken white rule with a dark hairline marks the lower third. A vertical white seam with a round grip separates the two images. At either endpoint the visible handle stays within the print. |
| Choice and review | A dark pill names the candidate. The saved state has a filled heart and “Picked”. A different candidate or ratio reads “Replace pick”. The review gives the saved proof, seed, framing and original download equal priority. An empty review has a single neutral panel. |
| Loading and failure | Reserve the final image dimensions on grey paper. Use a muted disabled pick while waiting. An unavailable frame shows its name, seed and a white retry button. The surviving image stays visible without an overlay. |
| Common states | Keep a 44 px minimum button height. Hover darkens the surface, press deepens the fill and keyboard focus adds a separate 2 px outline. The offline brief is a white dialog with a dim backdrop and a dark return button. |

展开画幅选单时，已选项用浅红底和勾标记，键盘焦点另有描边。联动倍率只显示一次，基础版的倍率按钮跟随各自图片。未加载和失败时保留图片占位，失败时显示对应种子及重试按钮。

## Reflow · 响应式布局

At 1040 px or less the tool group starts a new row. At 768 px the rail becomes a horizontal masthead. At 640 px the two full images stack with their own captions, while overlay retains both labels above one frame. At 360 px optional icons give way to the button names.

窄屏将侧栏换成横向导航，普通对照上下排列。叠图始终使用一个画框，两侧标识都保留。在 320 像素宽度检查画幅菜单、按钮名称和种子是否完整。

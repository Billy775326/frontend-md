# Runway · Trim a video shot

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md) · [Styles](../../../examples/gallery/runwayml.css) · [Interaction and acceptance](UX.md)

Let the moving image fill the stage from edge to edge. Both examples use the [same silent study](../../../examples/gallery/runwayml.js), a flight through a forested valley followed by a lake at dusk. Keep all marks and controls below the image. Set the 48 px title and controls in abcNormal where installed, then Arial. Use white ink on #030303, muted cool grey for secondary information and tabular figures for timecodes.

无声画面从山谷飞行切到暮色湖面。两版共用同一段本地绘制的画面。预览横向铺满，控件全部位于画面下方。标题使用紧凑的无衬线字体，黑色舞台配白字与冷灰次要文字，时间码使用等宽数字。

## Control states · 控件状态

| Element | Appearance |
| --- | --- |
| Edit list | A dark outlined action at the right of the masthead. Use the shared brief in the gallery. In a standalone file, show a light dialog over the dark stage with a distinct return button. |
| Transport | Keep Play and Pause in the same footprint. Put the cursor and clip duration on opposite sides of the seek bar. Use a white thumb on a contrasting track. The end position leaves the final included frame visible. |
| Marks | Pair each numeric field with an adjacent minutes, seconds and frames readout and a full-length slider. Align the pale selection band above both tracks. Hide the band for invalid marks, outline the fields in salmon and show a corrective sentence. |
| Preview | Default to a dark surface with a fine grey edge. The active state has a white fill, dark text and the label Exit range preview. Use a separate line for the loop bounds and duration. |
| Applied cut | Use a white button for trim or restore. Show Apply new marks only when the pending range differs. Keep the edit list download outlined. Give disabled actions muted grey text and a dim surface. |
| Playback interruption | A readable status and Retry playback action appear below the controls. Keep the time fields visible. |
| Input feedback | Hover lightens dark buttons and deepens pale actions. Press darkens the surface. Leave 3 px between each keyboard target and its light blue outline. Use targets at least 44 px high. |

播放和暂停共用一个位置。进度条旁分开显示播放位置与片长。入点和出点分别提供帧号、时间码及滑轨，选段色带按比例显示。范围无效时隐藏色带，用描边和文字指出原因。循环预览中按钮反白并显示退出操作。中断后在控件下方显示原因与重试按钮。禁用操作降低明度，焦点使用浅蓝描边。

## Narrow layouts · 窄屏

At 710 px and below, use a 16:9 preview window, put the seek bar on a separate row and place each mark slider below its numeric controls. Below 410 px omit the secondary project name and use a 32 px title. Preserve the editable values, timecodes and full action names.

宽度不超过 710 像素时使用 16:9 预览窗口，播放进度条独占一行，入出点滑轨分别放在数字控件下方。低于 410 像素时隐藏次要项目名称并缩小标题，保留完整时间码和操作文字。

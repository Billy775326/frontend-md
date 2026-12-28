# Netlify · Journal previews

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md) · [Styles](../../../examples/gallery/netlify.css) · [Interaction rules](UX.md)

Use a warm #f7f6f4 canvas, one broad white stage with 32 px corners and tight Systemia headings with Arial fallback. Use IBM Plex Mono with a monospace fallback for build status. Keep the journal artwork inside the preview. A cyan pill opens the selected edition.

暖灰画布承载 32 像素圆角的白色预览区。标题使用紧凑的 Systemia，回退 Arial。构建状态使用 IBM Plex Mono，回退系统等宽字体。期刊插图仅出现在预览内，青色胶囊按钮打开所选版本。

## Build states · 构建状态

| Surface | Treatment |
| --- | --- |
| Preview | Pair the pinned number with the open link. Edition 41 shows a morning crossing. Edition 42 shows the last ferry at dusk. Repeat the edition number in the artwork and separate tab. |
| New build | Keep progress or readiness under the artwork. Show the switch only when a second preview is available. In the enhanced view repeat the active review ID beside readiness. |
| Editor | In the enhanced view use a dark open-state pill and a pale teal strip for unsaved or saved status. Show the build number on the label and save button. Keep the counter and validation below the field. |
| Expiration | Replace the artwork and link with a muted notice. Keep the draft readable. Dim the unavailable save control. |
| Actions | Use white or transparent outlines for secondary controls. Cyan lightens on hover and deepens on press. Use a blue keyboard ring. Build context opens a rounded white dialog with a dim backdrop or the shared gallery reader. |

| 区域 | 表现 |
| --- | --- |
| 预览 | 固定版本号与打开入口相邻。第 41 版为清晨渡轮，第 42 版为傍晚末班船。插图标题与独立标签页都标明版次。 |
| 新构建 | 插图下显示进度或就绪状态，第二版可用后展示切换操作。增强版在就绪状态旁再次标注当前验收版本。 |
| 编辑器 | 增强版使用深色胶囊表示已展开，浅青色状态条区分草稿与已保存。标签和保存按钮显示构建号，下方显示字数和校验反馈。 |
| 过期 | 使用浅底提示替代插图和入口，保留可读的草稿，保存操作变暗。 |
| 操作 | 次操作使用白底或透明底描边。青色按钮悬停提亮、按下加深。键盘使用蓝色焦点框。构建说明使用白色圆角弹窗与遮罩，图库沿用阅读页。 |

Keep targets at least 44 px high. At 640 px and below stack review and simulation actions, use 22 px stage corners and keep the input at 16 px.

控件高度至少 44 像素。容器不超过 640 像素时，验收与模拟操作纵排，预览区圆角缩为 22 像素，输入文字保持 16 像素。

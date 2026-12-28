# Storybook · Upload stories

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md) · [Workbench styles](../../../examples/gallery/storybook.css) · [Reproduction rules](UX.md)

Use a midnight introduction (#0d1026) with pink, orange and blue glows behind the workbench. Keep the component catalogue white, the story tree cool gray and the canvas on a dotted grid. Prefer Nunito Sans with an Arial fallback. A pink book mark and white wordmark share the header with component notes.

深蓝色引导区用粉、橙、蓝色微光衬托工作台。组件目录为白色，故事树为冷灰色，画布使用点阵网格。优先使用 Nunito Sans，回退 Arial。页首并列展示粉色书本标识、白色名称与组件说明入口。

## Story and canvas states · 目录与画布状态

| Surface | Appearance |
| --- | --- |
| Toolbar | Keep the tree toggle outside the tree in both states. Show the selected story beside it. In the enhanced edition put the destination width on the width action. Show the actual width separately on the canvas ruler. |
| Tree | Highlight the selected story with pale blue fill, blue text and an outline. Leave unselected controls neutral. Collapsing the tree removes its column. |
| Canvas | Render the white component surface at exactly 360 or 640 CSS pixels. Stack the specimen at 360 px. At 640 px place actions beside the text. Keep the ruler and sharing controls outside the scroll region. Show directional buttons only on overflow and mute the unavailable direction. |
| Upload | Show the attachment prompt in the default state. Use the filename and a progress bar while uploading. The error uses a dark pink message, blue retry action and outlined remove action. Completion keeps the filename beside its success message. |
| Sharing | Show the compact query in blue monospace. Separate copy, open and portable save actions. When copying fails, reveal a selected read-only address. An unsupported query replaces the workbench with a warning and a default-story action. |
| Component notes | In the standalone file use a white dialog over a dimmed canvas with a blue return action. Use the shared reference view in the gallery. |

目录开关位于目录外。工具栏展示当前故事和可切换的目标宽度，标尺展示实际宽度。选中故事使用浅蓝底、蓝字与描边。收起后移除目录列。白色组件区使用实际 360 或 640 CSS 像素宽度，窄版纵向排列，宽版左右并排。标尺和分享操作留在滚动区外，只有画布溢出时才展示方向按钮，到达边界的方向置灰。

默认状态展示附件提示。上传中展示文件名和进度条，失败时用深粉色文字配合重试与移除按钮，成功时保留文件名。分享区以等宽字展示查询参数。复制失败后展示已选中的只读地址。不支持的参数用警告与恢复入口替换工作台。

## Focus and width · 焦点与宽度

Use pill buttons with 44 px minimum height. Hover and press deepen the tint. Distinguish focus with a blue outline on light backgrounds and pink on navy. At 785 px and below arrange stories in two columns above the canvas. At 520 px and below give the current story its own toolbar row and allow sharing actions to wrap. The host width never scales the specimen.

胶囊按钮至少高 44 像素，悬停和按下时逐级加深底色。浅底焦点环为蓝色，深蓝底为粉色。工作台不超过 785 像素时目录在画布上方分两列显示。到 520 像素时当前故事独占一行，分享操作换行。外部页面宽度不改变组件实际宽度。

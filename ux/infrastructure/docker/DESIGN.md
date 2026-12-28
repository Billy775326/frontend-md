# Docker · Sample API image

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md) · [Styles](../../../examples/gallery/docker.css) · [Interaction rules](UX.md)

Set the registry and choices on warm white (#fffdfa). Give the near-black command band (#101010) 48 px top corners. Use GT Planar for the title, GT Standard for controls and GT Mono for the pull reference, with Arial and monospace fallbacks. The only filled blue primary action copies the command.

暖白底色呈现仓库与选择项，近黑命令区顶部使用 48 像素圆角。标题、控件和镜像引用分别使用 GT Planar、GT Standard 和 GT Mono，回退 Arial 与系统等宽字体。蓝色填充主操作用于复制命令。

## Image states · 镜像状态

| Surface | Treatment |
| --- | --- |
| Tag and architecture | Use 3 px corners, thin gray outlines and black fill with white text for selection. Light controls darken on hover and press. The enhanced ARM laptop check has a blue edge and a named correction. |
| Command | Pair the tag and Linux architecture with the full monospace command. Allow visual wrapping anywhere in the digest. Keep excess height scrollable locally. |
| Inspect target | Pale blue text and border indicate an expanded inspector. Show the platform, digest prefix, length or missing status and the entire available value. |
| Copy | Use #475bff and deepen the fill on hover and press. Dim while busy or unavailable. Keep copy feedback beside the action. Give the selected command a visible focus outline after a failure. |
| Recovery | A warm warning beside the choices contains the recovery button. Replace the command with the missing or incomplete state. Image details opens a light dialog over a dim backdrop or the shared gallery reader. |

| 区域 | 表现 |
| --- | --- |
| 标签与架构 | 控件使用 3 像素圆角和灰色细边，选中项黑底白字。浅色控件悬停、按下时逐渐加深。增强版的 ARM 设备检查以蓝边和明确的切换按钮标识。 |
| 命令 | 标签、Linux 架构与完整等宽命令一同显示。长摘要允许任意位置换行，内容过高时仅命令区滚动。 |
| 核对目标 | 浅蓝文字与描边表示已展开，显示平台、摘要前缀、长度或缺失状态及可用的完整值。 |
| 复制 | 使用蓝色填充，悬停与按下时加深。复制中或不可用时变暗，反馈显示在操作旁。复制失败后选中命令并提供清晰焦点框。 |
| 恢复 | 选择区旁的暖色提示包含恢复按钮，原命令位置显示缺失或不完整状态。镜像说明使用带遮罩的浅色弹窗或图库阅读页。 |

Use 44 px minimum targets and blue focus outlines, switching to lavender on black. Reduce the terminal radius at 760 px and below. Stack selector groups at 520 px and below.

控件高度至少 44 像素。浅底使用蓝色焦点框，深底使用淡紫色。容器不超过 760 像素时缩小命令区圆角，不超过 520 像素时选择组上下排列。

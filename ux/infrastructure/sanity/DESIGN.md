# Sanity · Editorial preview

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md) · [Styles](../../../examples/gallery/sanity.css) · [Interaction rules](UX.md)

Keep the editor on #0b0b0b with neutral frames, tight display lettering and IBM Plex Mono revision labels. Use Arial and system monospace as offline fallbacks. The Seoul article has its own cream paper, serif headline and dusk skyline. Keep diagnostics outside that article.

编辑器使用 #0b0b0b 底色、中性灰边框、紧凑标题和 IBM Plex Mono 修订标签，离线可回退至 Arial 和系统等宽字体。首尔文章采用独立的米色纸面、衬线标题和黄昏天际线。诊断信息放在文章之外。

| Surface | Visual treatment |
| --- | --- |
| Fields | Near-black input and multiline summary have gray edges, white text and light blue keyboard outlines. An empty headline gets a coral edge and a written prompt. |
| Actions | Coral pills use dark text for contrast. Secondary actions use small-radius graphite rectangles. Hover and expanded trace use electric blue with white type. Press uses darker blue. Disabled buttons turn gray. |
| Revision status | Place a separate revision badge in each pane. Silver marks a pending request, coral marks failure and pale blue marks a discarded result. A green label names the reviewable revision. State words accompany every color. |
| Detail | A monospace trace sits beneath the preview controls. Standalone document notes use a dark dialog. At 850px or below, stack the preview after the fields and wrap actions inside their pane. |

| 区域 | 视觉表现 |
| --- | --- |
| 字段 | 深底输入框与多行摘要使用灰边白字和浅蓝色键盘焦点框。空标题用珊瑚色边线和文字提示。 |
| 操作 | 珊瑚色胶囊按钮用深色文字提高对比度。次要操作为小圆角深灰矩形。悬停和展开记录为电蓝底白字，按下时蓝色加深，禁用时置灰。 |
| 修订状态 | 草稿与预览各有版本标签。银灰、珊瑚色、浅蓝和绿色分别标记等待、失败、已丢弃和可审阅版本，每种状态都写明含义。 |
| 详情 | 等宽请求记录位于预览操作下方。独立文件中的文档说明为深色弹窗。宽度不超过 850px 时预览排在字段下方，按钮在各自区域内换行。 |

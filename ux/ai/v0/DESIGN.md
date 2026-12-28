# v0 · Landing page revisions

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md) · [Editor styles](../../../examples/gallery/v0.css) · [Workflow](UX.md)

Use a #fafafa canvas, white frames edged in #e4e4e7 and #171717 ink. Limit the editing surface to a single prompt, version history and a live preview. Keep the project name close to the wordmark. Set the title in tightly tracked Geist, Inter or a system sans at 36–56 px. In the [sample publication](../../../examples/gallery/v0.js), serif titles sit over warm Mesa and cool North Pass illustrations. Keep those colors inside the work being reviewed.

编辑器以浅灰底、细线白框和近黑文字呈现。标题使用紧凑的无衬线字体。项目名紧邻字标。界面保留一个输入区、历史记录和可操作的预览。两幅山景分别采用暖色和冷色，配衬线作品标题，色彩只留在作品内部。

## Control states · 控件状态

| Element | Appearance |
| --- | --- |
| Revision notes | A near-black rectangle in the header. The standalone dialog uses a white surface, subtle border, dim backdrop, three labeled notes and a distinct return action. Gallery notes use the shared reader and its selected or expanded entries. |
| Headline | Set a generous text area within the prompt frame. Use a gray placeholder, a darker hover border and an outer focus ring. Empty input has a dark red border and a corrective line. Keep typed text readable across wraps. |
| Import route menu | Pair the native square and checkmark with a 48 px label row. Underline on hover. Keyboard focus gets a separate outline. |
| Build and retry | A dark full-width build button sits under the prompt. Retry is a small outlined pill inside the failed row. A busy action reads Building or Retrying, with muted fill and a status line near the preview. |
| History | Thin separators, compact version numbers and wrapping names. Mark the active row with a dark inset rule, gray fill and the word Active. Display the failed input and missing resource below Build failed. A successful retry replaces that retry control with the new version number. |
| Comparison | Align two white previews at equal widths. Keep the version and role above each frame. The outlined comparison pill gains a gray fill when open. Restoration uses a black pill. A pale note beneath the previews explains which versions remain. |
| Trail notes | The full-width summary has a plus sign when closed and a minus when open. Set the trail length and access text below its heading. |
| Shared feedback | Buttons and summaries are at least 44 px tall. Hover uses a light fill and stronger edge. Pressed actions deepen to gray. Disabled buttons have muted ink and a pale fill. Leave 3 px around the dark focus outline. |

版本说明在独立页以白色弹窗展开，图库使用共享阅读页。空标题显示红边和纠正提示。勾选导入菜单时常显对勾，焦点另有外圈。构建和重试中，原按钮就地显示进度。历史记录用竖线、灰底和文字标明当前版本，失败项保留输入和缺失资源，恢复后列出新版本号。比较时在每份预览上方写明用途和版本。路线说明展开时加号变为减号。按钮和摘要至少高 44 像素，悬停、按下、禁用和键盘焦点各有独立表现。

## Narrow layouts · 窄屏

At 1000 px and below, stack comparisons with the active preview first. At 760 px and below put the preview above the prompt and history. At 420 px and below keep only the wordmark and notes in the masthead and give each comparison action its own row.

宽度不超过 1000 像素时上下对照，当前预览在前。到 760 像素时预览移到输入区和历史记录上方。到 420 像素时顶栏仅保留字标与说明，比较和恢复各占一行。

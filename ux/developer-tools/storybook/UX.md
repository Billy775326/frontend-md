# Storybook · Inspect component states

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L533) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L591)

**给参与者的任务**　把上传失败时的窄屏画面交给同事复现。如何确认切换宽度后链接仍指向失败状态？

## 组件状态审阅 · User decision

A designer reporting an upload bug must share the failing state at the correct preview width.

**体验目标**　浅色目录与独立画布并排，分享链接保留组件变体和视口。

## Journey · 操作路径

**试走路径**　扩大画布，选错误变体，缩回窄屏，核对链接中仍然是错误状态。

`Use 640 px canvas` → `Error variant` → `Use 360 px canvas`

After **Error variant** look for `state=error&w=640` · After **Use 360 px canvas** look for `w=360`.

## Transfer and evaluation · 迁移与验证

Have a second reader open the saved case on a narrower screen. Check whether they can identify the original canvas width and retry the same PDF. If they report their browser width instead, revisit the ruler and handoff text. 让另一位参与者在窄屏打开复现文件，核对能否指出原画布宽度并重试同一 PDF。若回答成浏览器宽度，应调整标尺和交接说明。

## Control choice and limits · 控件与适用边界

[Workspace navigation · 工作区导航](../../../patterns/navigation/sidebar.md)　Scope the catalog toggle to the story tree. Hide the tree in isolated canvas mode while keeping the story and viewport in the share link. See [canvas states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/storybook/DESIGN.md).

开关归属故事树。独立画布收起目录，链接仍保留变体与视口。

## Design preservation · 视觉保护

The dark introduction gives way to a bright catalog with thin separators and documentation navigation.

Keep the story tree beside an isolated canvas. Encode the selected variant and viewport in its shareable link.

**Trade-off** — A gallery of static thumbnails cannot expose focus and error transitions.

## Preserve reproducible links

Change the canvas width independently of upload state. Encode both in the share query, including when reproducing the error.

Read variant and width from the same location. Explain unsupported variants before using defaults. At narrow widths constrain scrolling to the component canvas and leave controls outside it.

**交互取舍**　画布宽度独立于上传状态，切换变体后分享链接同时携带状态和宽度。

## Reproduce an interrupted upload · 复现上传中断

1. The Default, Error variant, Uploading and Complete stories share a local PDF fixture. Start a simulated upload, inspect progress held at 48%, then finish, cancel or simulate failure. Retry keeps workshop.pdf. Remove file and Start over return to the default story. No file is sent.
2. Both editions start at 360 CSS pixels. In the enhanced edition change to 640 and back without changing the upload state. Hiding the story tree preserves the selected story and width. Use Escape or the same toolbar control to restore it.
3. If the canvas exceeds the available space, pan inside the canvas or use the ruler arrows. Keep the current story, width and share actions outside the scrolling surface. The host page must not overflow.
4. Copy the generated link and open it in another tab. Check the query, measured width, story and next action. The gallery link includes the edition. The standalone file fixes its own edition. Unsupported variants, widths or duplicate values require an explicit choice to use the default story.
5. Local links require the same path. On a different computer use **Save example** in the enhanced standalone file. It exports a portable HTML copy with the chosen variant and width. If clipboard access fails, select the read-only link for manual copying. Escape dismisses this fallback before restoring a hidden tree.

### 中文操作规则

1. 默认、失败、上传中与完成四个故事使用同一份本地 PDF 样本。上传进度停在 48% 供检查，可完成、取消或模拟失败。重试保留 workshop.pdf，移除文件或重新开始回到默认故事。没有文件上传至网络。
2. 两版初始画布均为 360 CSS 像素。增强版可切换至 640 再切回，上传状态保持不变。折叠目录时保留故事及宽度，按 Esc 或使用同一工具栏入口恢复。
3. 画布过宽时可在内部横向滚动或用标尺上的方向键移动。故事名称、宽度和分享操作留在滚动区外，页面本身不能横向溢出。
4. 将生成的链接复制到新标签页，核对参数、实测宽度、故事与后续操作。图库链接还包含版本，独立文件固定其自身版本。不支持的变体、宽度或重复参数须提示用户主动选择恢复默认故事。
5. 本地链接依赖相同路径。跨电脑交接可在增强版独立文件中使用 **Save example**，把当前变体和画布宽度保存为可移交的 HTML。剪贴板不可用时选中只读地址供手动复制。Esc 先关闭手动复制框，再恢复隐藏的目录。

[Story implementation · 组件实现](../../../examples/gallery/storybook.js) · [Browser checks · 浏览器验证](../../../tests/storybook.mjs)

## Acceptance

Open a copied link in a fresh window and verify the same variant, width and interactive state.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#storybook`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Error variant** and check for **Retry upload**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use 640 px canvas**. Look for **w=640**.
3. Use **Use 360 px canvas** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-storybook) · [Profile](../../../profiles/developer-tools/storybook.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

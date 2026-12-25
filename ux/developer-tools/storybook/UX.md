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

For an email preview encode client and locale too. Give the link to a second person and compare the reproduced state.

## Control choice and limits · 控件与适用边界

[Workspace navigation · 工作区导航](../../../patterns/navigation/sidebar.md)　Scope the catalog toggle to the story tree. Hide the tree in isolated canvas mode while keeping the story and viewport in the share link.

开关归属故事树。独立画布收起目录，链接仍保留变体与视口。

## Design preservation · 视觉保护

The dark introduction gives way to a bright catalog with thin separators and documentation navigation.

Keep the story tree beside an isolated canvas. Encode the selected variant and viewport in its shareable link.

**Trade-off** — A gallery of static thumbnails cannot expose focus and error transitions.

## Preserve reproducible links

Change the canvas width independently of upload state. Encode both in the share query, including when reproducing the error.

Read variant and width from the same location. Explain unsupported variants before using defaults. At narrow widths constrain scrolling to the component canvas and leave controls outside it.

**交互取舍**　画布宽度独立于上传状态，切换变体后分享链接同时携带状态和宽度。

## Acceptance

Open a copied link in a fresh window and verify the same variant, width and interactive state.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#storybook`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Error variant** and check for **Retry upload**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use 640 px canvas**. Look for **w=640**.
3. Use **Use 360 px canvas** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-storybook) · [Profile](../../../profiles/developer-tools/storybook.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

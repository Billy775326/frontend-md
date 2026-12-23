# Storybook · Inspect component states

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md)

**组件状态审阅** — 浅色目录与独立画布并排，分享链接保留组件变体和视口。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L285) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L140)

[UX.md · 体验设计与取舍](../../ux/developer-tools/storybook/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L186)

A designer reporting an upload bug must share the failing state at the correct preview width.

**给参与者的任务**　把上传失败时的窄屏画面交给同事复现。如何确认切换宽度后链接仍指向失败状态？

**试走路径**　扩大画布，选错误变体，缩回窄屏，核对链接中仍然是错误状态。

Both images follow **Error variant**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L118)　`Use 640 px canvas` → `Error variant` → `Use 360 px canvas`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Storybook · DESIGN.md](../../docs/gallery/storybook-design.png)](../../docs/gallery/storybook-design.png) | [![Storybook · DESIGN.md + UX.md](../../docs/gallery/storybook-design-ux.png)](../../docs/gallery/storybook-design-ux.png) |

**UX.md**　`Use 640 px canvas` → `w=640`　·　Undo / 返回　`Use 360 px canvas`

Change the canvas width independently of upload state. Encode both in the share query, including when reproducing the error. 画布宽度独立于上传状态，切换变体后分享链接同时携带状态和宽度。

**Try · 试一试**　`Error variant` → `Retry upload`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-storybook)

<!-- gallery:end -->

## Visual evidence

The dark introduction gives way to a bright catalog with thin separators and documentation navigation.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L533) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L591)

## Proposed interaction

Keep the story tree beside an isolated canvas. Encode the selected variant and viewport in its shareable link.

## Trade-off

A gallery of static thumbnails cannot expose focus and error transitions.

## Acceptance case

Open a copied link in a fresh window and verify the same variant, width and interactive state.

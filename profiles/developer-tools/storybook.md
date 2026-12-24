# Storybook · Inspect component states

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md)

**组件状态审阅** — 浅色目录与独立画布并排，分享链接保留组件变体和视口。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/storybook/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-storybook) · [Run locally · 离线试用](../../examples/gallery/README.md)

A designer reporting an upload bug must share the failing state at the correct preview width.

**Same action · 同一步操作**　`Error variant` → `Retry upload`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Storybook · DESIGN.md](../../docs/gallery/storybook-design.png)](../../docs/gallery/storybook-design.png) | [![Storybook · DESIGN.md + UX.md](../../docs/gallery/storybook-design-ux.png)](../../docs/gallery/storybook-design-ux.png) |

Change the canvas width independently of upload state. Encode both in the share query, including when reproducing the error. 画布宽度独立于上传状态，切换变体后分享链接同时携带状态和宽度。

### Try it · 试一试

**给参与者的任务**　把上传失败时的窄屏画面交给同事复现。如何确认切换宽度后链接仍指向失败状态？

**试走路径**　扩大画布，选错误变体，缩回窄屏，核对链接中仍然是错误状态。

`Use 640 px canvas` → `Error variant` → `Use 360 px canvas`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Use 640 px canvas` → `w=640`　·　Undo / 返回　`Use 360 px canvas`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L285) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L140) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L186) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L118)

</details>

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

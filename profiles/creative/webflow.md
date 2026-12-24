# Webflow · Check a site before publishing

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/webflow/DESIGN.md)

**站点发布检查** — 深色边栏列出阻塞项，点击定位白色预览中的元素，修复后保留其他问题。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/creative/webflow/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-webflow) · [Run locally · 离线试用](../../examples/gallery/README.md)

A publisher needs to fix the title while keeping separate caption and footer problems visible.

**Same action · 同一步操作**　`Fix missing title` → `2 blockers left`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Webflow · DESIGN.md](../../docs/gallery/webflow-design.png)](../../docs/gallery/webflow-design.png) | [![Webflow · DESIGN.md + UX.md](../../docs/gallery/webflow-design-ux.png)](../../docs/gallery/webflow-design-ux.png) |

Let the caption blocker open its exact field in context. Retain the caption draft when fixing the independent title issue. 从缺失说明定位到图片文本框，修复页面标题时不丢还未提交的说明。

### Try it · 试一试

**给参与者的任务**　正在写图片说明时先解决标题问题。回来说明还剩哪些发布障碍，图注是否还在。

**试走路径**　先定位图注问题，修复标题，确认仍有两个阻塞项，再关掉图注编辑。

`Inspect image 01` → `Fix missing title` → `Close image field`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Inspect image 01` → `Caption for image 01`　·　Undo / 返回　`Close image field`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L669) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L105) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L105) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L86)

</details>

<!-- gallery:end -->

## Visual evidence

Dark framing contrasts with a white working area and a restrained spectral accent.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/webflow/DESIGN.md?plain=1#L404) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/webflow/DESIGN.md?plain=1#L467)

## Proposed interaction

Keep the preview white and group outstanding issues in the surrounding frame. Link each issue to its exact element.

## Trade-off

One unexplained disabled publish button hides the next useful action.

## Acceptance case

Fix the second of three problems and verify the panel retains the other two and current page.

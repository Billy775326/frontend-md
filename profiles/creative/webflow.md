# Webflow · Check a site before publishing

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/webflow/DESIGN.md)

**站点发布检查** — 深色边栏列出阻塞项，点击定位白色预览中的元素，修复后保留其他问题。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L669) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L105)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Webflow · DESIGN.md](../../docs/gallery/webflow-design.png)](../../docs/gallery/webflow-design.png) | [![Webflow · DESIGN.md + UX.md](../../docs/gallery/webflow-design-ux.png)](../../docs/gallery/webflow-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Fix missing title` → `2 blockers left`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-webflow)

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

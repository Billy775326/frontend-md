# Sanity · Preview editorial changes

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md)

**内容发布前预览** — 深色面板标注预览修订，迟到响应不得覆盖新内容。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L453) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L175)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Sanity · DESIGN.md](../../docs/gallery/sanity-design.png)](../../docs/gallery/sanity-design.png) | [![Sanity · DESIGN.md + UX.md](../../docs/gallery/sanity-design-ux.png)](../../docs/gallery/sanity-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Receive late preview` → `Older response ignored`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-sanity)

<!-- gallery:end -->

## Visual evidence

A structured near-black working surface leaves room for visually independent content.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L210) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L98)

## Proposed interaction

Pair editable fields with a preview. Mark the revision rendered in the preview and indicate pending changes.

## Trade-off

An unlabeled live preview can make unsaved edits appear published.

## Acceptance case

Delay preview rendering and type twice. An older response cannot replace the newest revision.

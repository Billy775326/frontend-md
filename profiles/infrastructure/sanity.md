# Sanity · Preview editorial changes

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md)

**内容发布前预览** — 深色面板标注预览修订，迟到响应不得覆盖新内容。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Preview has no revision label · 预览未标注修订版本

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Sanity · Preview has no revision label](../../docs/gallery/sanity-before.png) | ![Sanity · Receive late preview](../../docs/gallery/sanity-ui.png) | ![Sanity · Older response ignored](../../docs/gallery/sanity-ux.png) |

**Try · 试一试**　`Receive late preview` → `Older response ignored`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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

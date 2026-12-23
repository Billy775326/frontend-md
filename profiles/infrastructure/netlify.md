# Netlify · Review a site preview

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md)

**站点预览验收** — 白色预览区固定构建版本，出现新构建也不替换正在验收的页面。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Preview tracks the newest build · 预览被新构建替换

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Netlify · Preview tracks the newest build](../../docs/gallery/netlify-before.png) | ![Netlify · Finish newer build](../../docs/gallery/netlify-ui.png) | ![Netlify · Build 42 ready](../../docs/gallery/netlify-ux.png) |

**Try · 试一试**　`Finish newer build` → `Build 42 ready`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

<!-- gallery:end -->

## Visual evidence

Large rounded white stages frame content, with cyan reserved for the strongest action.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L556)

## Proposed interaction

Show a preview and its build status together. Open the selected preview in a separate tab with its version visible.

## Trade-off

A global latest link can replace the build under review.

## Acceptance case

Finish a newer build while reviewing an older one. The active preview remains pinned.

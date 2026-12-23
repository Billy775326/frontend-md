# Pinterest · Collect visual references

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md)

**灵感素材收藏** — 瀑布流保留可聚焦收藏入口，预览返回按图片标识恢复位置。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Hover is the only save path · 收藏只能依靠悬停

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Pinterest · Hover is the only save path](../../docs/gallery/pinterest-before.png) | ![Pinterest · Save to Travel](../../docs/gallery/pinterest-ui.png) | ![Pinterest · Saved to Travel](../../docs/gallery/pinterest-ux.png) |

**Try · 试一试**　`Save to Travel` → `Saved to Travel`

[UX.md · 14. Accessibility](../../UX.md#14-accessibility) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-pinterest)

<!-- gallery:end -->

## Visual evidence

A masonry grid lets images vary in height while red marks the save decision.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md?plain=1#L372) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md?plain=1#L426)

## Proposed interaction

Keep a visible Save action with a board chooser. Restore the same item after preview even when nearby images load.

## Trade-off

Hover-only actions disappear for touch and keyboard users.

## Acceptance case

Save by keyboard, open a tall image and return after the grid reflows. Focus follows the original item.

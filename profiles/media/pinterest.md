# Pinterest · Collect visual references

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md)

**灵感素材收藏** — 瀑布流保留可聚焦收藏入口，预览返回按图片标识恢复位置。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/pinterest/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-pinterest) · [Run locally · 离线试用](../../examples/gallery/README.md)

A traveler collecting inspiration needs to verify that Harbor reached the intended board.

**Same action · 同一步操作**　`Save to Travel` → `Saved to Travel`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Pinterest · DESIGN.md](../../docs/gallery/pinterest-design.png)](../../docs/gallery/pinterest-design.png) | [![Pinterest · DESIGN.md + UX.md](../../docs/gallery/pinterest-design-ux.png)](../../docs/gallery/pinterest-design-ux.png) |

Inspect the Travel board without unmounting the gallery. Update membership immediately as the Harbor image is saved or removed. 在瀑布流原位预览旅行收藏夹，保存和移除港口图时同步更新。

### Try it · 试一试

**给参与者的任务**　把海港图收进旅行画板，再确认是否存对地方。撤销后它还在哪里？

**试走路径**　查看旅行画板，返回保存海港图，再次查看，撤销后确认画板内容。

`Preview Travel board` → `Close board` → `Save to Travel` → `Preview Travel board` → `Undo save`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview Travel board` → `No Harbor pin`　·　Undo / 返回　`Close board`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 14. Accessibility](../../UX.md#14-accessibility)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L909) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L92) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L115) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L62)

</details>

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

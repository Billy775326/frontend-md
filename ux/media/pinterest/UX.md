# Pinterest · Collect visual references

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md?plain=1#L372) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md?plain=1#L426)

**给参与者的任务**　把海港图收进旅行画板，再确认是否存对地方。撤销后它还在哪里？

## 灵感素材收藏 · User decision

A traveler collecting inspiration needs to verify that Harbor reached the intended board.

**体验目标**　瀑布流保留可聚焦收藏入口，预览返回按图片标识恢复位置。

## Journey · 操作路径

**试走路径**　查看旅行画板，返回保存海港图，再次查看，撤销后确认画板内容。

`Preview Travel board` → `Close board` → `Save to Travel` → `Preview Travel board` → `Undo save`

After **Preview Travel board** look for `Travel · Harbor` · After **Undo save** look for `No Harbor`.

## Transfer and evaluation · 迁移与验证

For a bookmark manager return to the original item. Ask which collection changed and check for an accidental second save.

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Anchor return to the focused pin after the masonry columns reflow. If the pin disappears, move to the next saved item in reading order.

瀑布流重排后按图返回，图片消失则聚焦相邻收藏。

## Design preservation · 视觉保护

A masonry grid lets images vary in height while red marks the save decision.

Keep a visible Save action with a board chooser. Restore the same item after preview even when nearby images load.

**Trade-off** — Hover-only actions disappear for touch and keyboard users.

## Restore a pin by identity

Inspect the Travel board without unmounting the gallery. Update membership immediately as the Harbor image is saved or removed.

Return from detail to the same pin after masonry reflow. Keep a touch-accessible save target. When board sync fails revert the affected membership and offer another board.

**交互取舍**　在瀑布流原位预览旅行收藏夹，保存和移除港口图时同步更新。

## Acceptance

Save by keyboard, open a tall image and return after the grid reflows. Focus follows the original item.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#pinterest`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Save to Travel** and check for **Saved to Travel**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview Travel board**. Look for **No Harbor pin**.
3. Use **Close board** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-pinterest) · [Profile](../../../profiles/media/pinterest.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

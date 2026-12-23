# Pinterest · Collect visual references

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md?plain=1#L372) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/pinterest/DESIGN.md?plain=1#L426)

**灵感素材收藏**　瀑布流保留可聚焦收藏入口，预览返回按图片标识恢复位置。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#pinterest`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Save to Travel** and check for **Saved to Travel**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview Travel board**. Look for **No Harbor pin**.
3. Use **Close board** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-pinterest) · [Profile](../../../profiles/media/pinterest.md) · [All UX specs](../../README.md#media)

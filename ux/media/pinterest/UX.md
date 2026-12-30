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

Ask a traveler to save Harbor to Travel and Typography, then undo only the second save. Change the column count while Old town is open. Check where focus lands when the photo closes and which board still contains Harbor.

把 Harbor 分别收藏到 Travel 和 Typography，再只撤销第二次收藏。打开 Old town 期间改变列数，检查关图后的焦点和仍然保留 Harbor 的画板。

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Keep a single destination selector above the masonry. Name the destination on each visible save action. If most pins need different destinations, compare a per-pin chooser with the shared one. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/pinterest/DESIGN.md).

瀑布流上方选择目标画板，每张图的收藏操作都显示目标名。若相邻图片常需存入不同画板，应比较逐图选择与共享选择的操作成本。

## Design preservation · 视觉保护

A masonry grid lets images vary in height while red marks the save decision.

Keep a visible Save action with a board chooser. Restore the same item after preview even when nearby images load.

**Trade-off** — Hover-only actions disappear for touch and keyboard users.

## Restore a pin by identity

Inspect the Travel board without unmounting the gallery. Update membership immediately as the Harbor image is saved or removed.

Return from detail to the same pin after masonry reflow. Keep a touch-accessible save target. When board sync fails revert the affected membership and offer another board.

**交互取舍**　在瀑布流原位预览旅行收藏夹，保存和移除港口图时同步更新。

## A board for the weekend · 周末画板

1. Choose Travel, Typography or Palette. Show the current count beside every option. Until a board is chosen, Cancel and Escape leave the destination and simulation setting unchanged.
2. Save each image at most once per board. Undo removes only that membership. In UX the open preview follows the selected board without replacing the gallery. Choose a thumbnail to focus its original pin.
3. Open the full photo in a dialog. Close it with the button or Escape. Return to the triggering image even when resizing has moved it to another column.
4. In UX check **Fail next save locally**, then choose a board. The next save fails once and leaves every count intact. Retry the same pin or choose a different board, review its name and save explicitly. Switching boards alone never copies a pin.

### 中文操作规则

1. 选择 Travel、Typography 或 Palette，每个选项显示现有数量。确认前取消或按 Escape，原画板和模拟设置均保持不变。
2. 同一张图在每个画板最多保存一次。撤销仅移除当前画板中的记录。UX 版展开预览后，切换画板时保留瀑布流，选择缩略入口即可聚焦原图。
3. 通过弹窗查看完整图片。用按钮或 Escape 关闭，即使窗口变化导致图片换列，也回到原图。
4. UX 版勾选 **Fail next save locally** 后选择画板。下一次保存失败，各画板数量不变。可重试原图，或另选画板，核对名称后主动保存。仅切换画板不会复制收藏。

[Example · 示例实现](../../../examples/gallery/pinterest.js) · [Browser checks · 浏览器验证](../../../tests/pinterest.mjs)

## Acceptance

Save by keyboard, open a tall image and return after the grid reflows. Focus follows the original item.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#pinterest`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Save to Travel** and check for **Saved to Travel**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview Travel board**. Look for **No Harbor pin**.
3. Use **Close board** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-pinterest) · [Profile](../../../profiles/media/pinterest.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

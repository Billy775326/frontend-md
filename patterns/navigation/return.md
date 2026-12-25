# Return to an item · 原位返回

[All patterns · 交互模式](../README.md) · [Pinterest · Collect visual references](../../ux/media/pinterest/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

For feeds, maps and collections, record the item ID, invoking control, query and sorting before leaving. Keep a stable destination URL separate from a temporary scroll position.

## Behavior

Reapply the query first. Wait for the target in the new layout, then reveal it and restore focus. On deletion, choose the nearest surviving result and explain the change. Empty results return to filters.

## Test the boundary

Open the fourth item, resize until columns change and go back. Repeat after removal. A cached pixel offset alone should fail this exercise.

## 适用条件与验收

离开列表记住对象、入口与查询，返回先恢复筛选再按标识定位。第四项在重排后仍能返回，删除后说明变化并聚焦邻项，空列表回筛选。

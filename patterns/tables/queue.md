# Queue decisions · 队列处理

[All patterns · 交互模式](../README.md) · [Superhuman · Process an inbox](../../ux/developer-tools/superhuman/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Use a queue for decisions that advance to another item. Keep decisions separate from read state. For bulk actions identify the selected set and intersect the permissions of its members.

## Behavior

Keep the next item predictable when a row exits. Restore a reversible action to the original collection, including when the last row vanished. Explain exclusions before narrowing a batch.

## Test the boundary

Process the last item by keyboard and undo. Repeat with a mixed selection and a changed filter. Verify the affected IDs rather than just the count.

## 适用条件与验收

队列区分已读与已处理。批量动作按所选权限交集决定，缩小范围先说明。处理末项后撤销，再筛选混合批次，核对具体对象。

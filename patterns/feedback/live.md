# Live updates · 实时变化

[All patterns · 交互模式](../README.md) · [VoltAgent · Inspect agent events](../../ux/ai/voltagent/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Choose whether currency or a stable reading position matters more. Update a value in place for a watched object. Queue new rows while someone inspects history and offer an explicit resume control.

## Behavior

Show observation time and stale status. Batch nonurgent announcements. Preserve the selection through sorting and reconnects. When old data expires, explain the gap before jumping.

## Test the boundary

Pause at an error, append events, disconnect and reconnect. Confirm the anchor, unread count and one copy of each event after resume.

## 适用条件与验收

观察对象原位更新，阅读历史时暂存新增项并提供恢复跟随。标明观测时间与失效状态。断线重连后核对阅读锚点、未读数和去重。

# Review before acting · 操作前复核

[All patterns · 交互模式](../README.md) · [SAP · Approve a purchase request](../../ux/productivity/sap/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Add a review when a decision changes access, money, audience or external state. For inexpensive reversible edits, use direct feedback and undo. Keep routine navigation away from commitment.

## Behavior

Name the actor, target, consequence and effective time near the action. Recheck permission and revision at submission. A changed target invalidates approval. Uncertain outcomes need reconciliation before retry.

## Test the boundary

Change the target during review, then revoke permission. The old confirmation must not apply. Verify the negative path against a real server in the adopting product.

## 适用条件与验收

权限、资金、接收范围或外部状态变化才加复核。动作旁展示对象、后果与生效时间。换目标或撤权后旧确认失效，服务端另验。

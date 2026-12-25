# Retry boundary · 重试范围

[All patterns · 交互模式](../README.md) · [Stripe · Investigate webhook delivery](../../ux/finance/stripe/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Determine whether work failed, partially completed or has an unknown outcome. Offer retry beside the smallest safe unit. For an atomic package, make its full scope visible before repeating it.

## Behavior

Keep completed targets visible. Reconcile timeouts by operation ID, lock only pending targets and make the server enforce duplicate protection. Provide correction for invalid input and access guidance for denied requests.

## Test the boundary

Simulate a success with a lost response alongside one failure. A retry must exclude the success. Prove this with delivery records in integration tests.

## 适用条件与验收

区分失败、部分完成和结果未知。重试只覆盖安全单元，超时先按操作号核实。模拟成功回执丢失与单项失败，用投递记录验证成功项不重发。

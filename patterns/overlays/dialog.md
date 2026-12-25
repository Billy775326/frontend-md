# Temporary dialog · 临时弹窗

[All patterns · 交互模式](../README.md) · [Saint Laurent · Inspect garment details](../../ux/commerce/ysl/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Use a modal when the current page must wait for a short choice or closeable preview. Use a page for a long task that needs its own URL, and inline disclosure for a small explanation.

## Behavior

Name the dialog, choose a meaningful initial focus and keep background actions inert. Offer a visible close control and Escape. Guard unsaved changes before allowing outside dismissal.

## Test the boundary

Open from the second item, tab in both directions, dismiss and verify focus on the second trigger. On navigation move focus to the new heading instead.

## 适用条件与验收

短暂阻断用弹窗，长任务用独立页面。初始焦点有明确目标，背景不可操作，提供关闭键和 Esc。取消回第二个触发源，导航成功聚焦新标题。

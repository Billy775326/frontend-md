# Switching views · 同级视图切换

[All patterns · 交互模式](../README.md) · [Airtable · Switch record views](../../ux/creative/airtable/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Use tabs for peer panels sharing one context. Use links for separate destinations and a labeled choice for a setting that changes a value. Do not make a tab switch commit edits.

## Behavior

For actual tabs, keep one tab stop in the strip, arrow between peers, and expose the selected panel. If loading is slow, wait for Enter or Space. Keep draft state keyed by object across panels.

## Test the boundary

Change view with a draft, then hide the selected item with a filter. Explain its absence and provide a path back. Check a long tab name at phone width.

## 适用条件与验收

同一上下文内切面板才用页签。独立页面用链接，改值用选择控件。方向键移动，慢加载时主动确认。带草稿切换并筛掉当前项，验证能找回。

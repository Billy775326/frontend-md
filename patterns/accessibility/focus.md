# Focus recovery · 焦点恢复

[All patterns · 交互模式](../README.md) · [GitHub · Follow an issue thread](../../ux/developer-tools/github/UX.md)

## When it fits

Choose a return point by intent. A cancelled overlay returns to its trigger, a successful navigation to the new heading, and a deleted item to the next meaningful neighbor. Use normal reading order for passive updates.

## Behavior

Prefer native controls. Keep a visible focus ring, a name independent of hover, and state available to assistive technology. Keep the focused node mounted across a toggle when possible. Avoid positive tabindex.

## Test the boundary

Run forward and backward with keyboard only, then repeat with zoom, long labels and reduced motion. Check the accessible tree and separately listen with a screen reader on supported platforms.

## 适用条件与验收

按意图恢复焦点。取消回入口，导航到标题，删除到相邻项。用原生控件，名称不依赖悬停。键盘正反向、放大、长文本和减少动效后复测，读屏另验。

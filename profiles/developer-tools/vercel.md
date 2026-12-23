# Vercel · Compare preview deployments

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md)

**预览环境比对** — 黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Actions lack an environment · 预览与上线目标混淆

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Vercel · Actions lack an environment](../../docs/gallery/vercel-before.png) | ![Vercel · Inspect previous](../../docs/gallery/vercel-ui.png) | ![Vercel · Commit 71cb](../../docs/gallery/vercel-ux.png) |

**Try · 试一试**　`Inspect previous` → `Commit 71cb`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

<!-- gallery:end -->

## Visual evidence

A monochrome structure gives strong hierarchy to environment labels with limited gradient emphasis.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L489) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L579)

## Proposed interaction

Keep branch, commit and destination beside each preview link. Isolate promotion behind a target review.

## Trade-off

Identical preview and promotion buttons invite mistakes between environments.

## Acceptance case

Select an older preview and verify its own commit and destination appear before promotion.

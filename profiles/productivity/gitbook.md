# GitBook · Navigate versioned documentation

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitbook/DESIGN.md)

**版本化文档查阅** — 白色阅读区固定版本，旧版缺少章节时说明并返回最近父级。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Version change loses the topic · 切换版本后丢失章节

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![GitBook · Version change loses the topic](../../docs/gallery/gitbook-before.png) | ![GitBook · Version 1](../../docs/gallery/gitbook-ui.png) | ![GitBook · Unavailable in v1](../../docs/gallery/gitbook-ux.png) |

**Try · 试一试**　`Version 1` → `Unavailable in v1`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

<!-- gallery:end -->

## Visual evidence

White paper and a small orange emphasis favor a single reading path.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitbook/DESIGN.md?plain=1#L456) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitbook/DESIGN.md?plain=1#L522)

## Proposed interaction

Keep the documentation version beside the page title. Link to the equivalent section when it exists.

## Trade-off

Sending every version change to the home page loses the reader's task.

## Acceptance case

Select a version missing the current topic. Explain the gap and offer the nearest parent.

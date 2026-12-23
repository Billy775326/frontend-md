# GitBook · Navigate versioned documentation

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitbook/DESIGN.md)

**版本化文档查阅** — 白色阅读区固定版本，旧版缺少章节时说明并返回最近父级。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L517) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L51)

[Task UX.md · 专属规范](../../ux/productivity/gitbook/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L61)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![GitBook · DESIGN.md](../../docs/gallery/gitbook-design.png)](../../docs/gallery/gitbook-design.png) | [![GitBook · DESIGN.md + UX.md](../../docs/gallery/gitbook-design-ux.png)](../../docs/gallery/gitbook-design-ux.png) |

**UX.md**　`Open Imports overview` → `Imports overview · v2`　·　Undo / 返回　`Return to topic`

Open the nearest shared parent when a version lacks the topic. Keep the requested path so returning to v2 can recover the example. 旧版缺页时查看最近的共有父级，返回新版仍定位到原章节。

**Try · 试一试**　`Version 1` → `Unavailable in v1`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-gitbook)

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

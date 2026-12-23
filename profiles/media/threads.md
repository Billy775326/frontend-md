# Threads · Read a reply chain

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md)

**社交回复链阅读** — 细线分隔回复，保留父帖，展开上方分支不改变当前阅读锚点。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L957) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L164)

[Task UX.md · 专属规范](../../ux/media/threads/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L201)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Threads · DESIGN.md](../../docs/gallery/threads-design.png)](../../docs/gallery/threads-design.png) | [![Threads · DESIGN.md + UX.md](../../docs/gallery/threads-design-ux.png)](../../docs/gallery/threads-design-ux.png) |

**UX.md**　`Reply to Robin` → `Draft for Robin`　·　Undo / 返回　`Hide reply`

Attach the composer to Robin’s reply. Keep the author and the in-progress text together when older replies expand above it. 把回复框绑定 Robin，展开上方旧回复后保留收件人和草稿。

**Try · 试一试**　`Show earlier replies` → `Nora replied`

[UX.md · 01. Information architecture](../../UX.md#01-information-architecture) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-threads)

<!-- gallery:end -->

## Visual evidence

System typography and hairline divisions make the post the dominant element.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L370)

## Proposed interaction

Show the parent above a focused reply chain. Expand intervening replies on demand and preserve the reading anchor.

## Trade-off

Flattening all replies obscures who answered whom.

## Acceptance case

Expand a hidden branch above the current reply and verify the same parent and reply remain identifiable.

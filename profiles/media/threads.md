# Threads · Read a reply chain

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md)

**社交回复链阅读** — 细线分隔回复，保留父帖，展开上方分支不改变当前阅读锚点。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Replies lack their parent · 回复被平铺，缺少父帖关系

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Threads · Replies lack their parent](../../docs/gallery/threads-before.png) | ![Threads · Show earlier replies](../../docs/gallery/threads-ui.png) | ![Threads · Nora replied](../../docs/gallery/threads-ux.png) |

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

# 1win · Follow a live fixture board

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md)

**实时赛程跟踪** — 深色密集赛程用文字配状态色，比分刷新后固定当前赛事与焦点。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L837) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L1)

[Task UX.md · 专属规范](../../ux/media/1win/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![1win · DESIGN.md](../../docs/gallery/1win-design.png)](../../docs/gallery/1win-design.png) | [![1win · DESIGN.md + UX.md](../../docs/gallery/1win-design-ux.png)](../../docs/gallery/1win-design-ux.png) |

**UX.md**　`Follow pitch 02` → `Pitch 02 · 63′`　·　Undo / 返回　`All fixtures`

Follow one fixture by pitch ID through a score update. Let the reader isolate City and Park without losing the surrounding schedule. 按场次锁定 02 号球场，比分刷新后保留关注对象，退出后恢复全场赛程。

**Try · 试一试**　`Refresh scores` → `Orchard 2`

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-1win)

<!-- gallery:end -->

## Visual evidence

Dense near-black rails use heavy type with green and blue signals.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md?plain=1#L286) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md?plain=1#L348)

## Proposed interaction

For a read-only score board, anchor the chosen match and pair live indicators with text and update time.

## Trade-off

Automatic rail rotation moves a match away while someone is reading it.

## Acceptance case

Update three scores while one fixture has focus. Its position and focus stay stable.

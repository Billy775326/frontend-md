# 1win · Follow a live fixture board

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md)

**实时赛程跟踪** — 深色密集赛程用文字配状态色，比分刷新后固定当前赛事与焦点。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Rotating scores hide the pinned game · 轮播切走正在看的比赛

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![1win · Rotating scores hide the pinned game](../../docs/gallery/1win-before.png) | ![1win · Refresh scores](../../docs/gallery/1win-ui.png) | ![1win · Orchard 2](../../docs/gallery/1win-ux.png) |

**Try · 试一试**　`Refresh scores` → `Orchard 2`

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-media)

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

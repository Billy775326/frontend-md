# 1win · Follow a live fixture board

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md)

**实时赛程跟踪** — 深色密集赛程用文字配状态色，比分刷新后固定当前赛事与焦点。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/1win/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-1win) · [Run locally · 离线试用](../../examples/gallery/README.md)

A spectator following one pitch needs to stay on that fixture when another score changes.

**Same action · 同一步操作**　`Refresh scores` → `Orchard 2`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![1win · DESIGN.md](../../docs/gallery/1win-design.png)](../../docs/gallery/1win-design.png) | [![1win · DESIGN.md + UX.md](../../docs/gallery/1win-design-ux.png)](../../docs/gallery/1win-design-ux.png) |

Follow one fixture by pitch ID through a score update. Let the reader isolate City and Park without losing the surrounding schedule. 按场次锁定 02 号球场，比分刷新后保留关注对象，退出后恢复全场赛程。

### Try it · 试一试

**给参与者的任务**　你在关注二号场地。其他场次比分变动后，如何确定你看的仍是原来的比赛？

**试走路径**　刷新比分，锁定二号场地，重放开场数据，确认关注对象没有跟随名次移动。

`Refresh scores` → `Follow pitch 02` → `Replay scores`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Follow pitch 02` → `Pitch 02 · 63′`　·　Undo / 返回　`All fixtures`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L837) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L1) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L1)

</details>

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

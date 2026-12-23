# Ferrari · Browse racing heritage

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ferrari/DESIGN.md)

**赛事历史浏览** — 深色影像与浅色史料交替，按赛季定位，无需播放也能读到赛事记录。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1037) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L36)

[UX.md · 体验设计与取舍](../../ux/automotive/ferrari/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L50)

A racing historian wants to read the correct Monza record with video turned off.

**给参与者的任务**　不播放影片，找出 1984 年蒙扎的档案，再对比前一年同场地的记录。

**试走路径**　打开文字档案，查 1984 年蒙扎记录，返回 1983 年再切回影像。

Both images follow **1984 season**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/automotive.js#L28)　`Text archive` → `1984 season` → `1983 season` → `Show film still`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Ferrari · DESIGN.md](../../docs/gallery/ferrari-design.png)](../../docs/gallery/ferrari-design.png) | [![Ferrari · DESIGN.md + UX.md](../../docs/gallery/ferrari-design-ux.png)](../../docs/gallery/ferrari-design-ux.png) |

**UX.md**　`Text archive` → `Season index`　·　Undo / 返回　`Show film still`

Let readers replace film with a chronological text index. Follow the selected season without starting playback. 可直接切到赛季文字索引，换年份时标出当季记录，全程不自动播放。

**Try · 试一试**　`1984 season` → `Monza · 1984`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-ferrari)

<!-- gallery:end -->

## Visual evidence

Cinematic dark sequences alternate with bright editorial passages.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ferrari/DESIGN.md?plain=1#L358) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ferrari/DESIGN.md?plain=1#L408)

## Proposed interaction

Use a season index to enter a story. Keep race dates and linked vehicle notes beside each chapter.

## Trade-off

A continuous video timeline prevents direct access to a particular season.

## Acceptance case

Jump to an earlier season with media paused and locate its race notes without playback.

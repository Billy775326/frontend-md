# Ferrari · Browse racing heritage

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ferrari/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ferrari/DESIGN.md?plain=1#L358) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ferrari/DESIGN.md?plain=1#L408)

**给参与者的任务**　不播放影片，找出 1984 年蒙扎的档案，再对比前一年同场地的记录。

## 赛事历史浏览 · User decision

A racing historian wants to read the correct Monza record with video turned off.

**体验目标**　深色影像与浅色史料交替，按赛季定位，无需播放也能读到赛事记录。

## Journey · 操作路径

**试走路径**　打开文字档案，查 1984 年蒙扎记录，返回 1983 年再切回影像。

`Text archive` → `1984 season` → `1983 season` → `Show film still`

After **1984 season** look for `Monza · 1984`.

## Transfer and evaluation · 迁移与验证

For a performance archive pair venue with year. Ask for the season and record without playing media.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Anchor seasons in the light record sections so video can be skipped. A race spanning classifications needs an event link beneath its season.

按赛季直达浅色史料区，跨组别比赛提供独立赛事入口。

## Design preservation · 视觉保护

Cinematic dark sequences alternate with bright editorial passages.

Use a season index to enter a story. Keep race dates and linked vehicle notes beside each chapter.

**Trade-off** — A continuous video timeline prevents direct access to a particular season.

## Read without playback

Let readers replace film with a chronological text index. Follow the selected season without starting playback.

Keep dates and written race records available independently of media loading. Preserve the season when the film fails or motion is reduced. Return from a record to the same year.

**交互取舍**　可直接切到赛季文字索引，换年份时标出当季记录，全程不自动播放。

## Acceptance

Jump to an earlier season with media paused and locate its race notes without playback.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ferrari`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **1984 season** and check for **Monza · 1984**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Text archive**. Look for **Season index**.
3. Use **Show film still** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ferrari) · [Profile](../../../profiles/automotive/ferrari.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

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

In a theatre archive, hold the venue constant and ask which year lacks a rehearsal sheet. Check whether readers confuse missing documentation with a cancelled rehearsal.

剧院档案也可固定场馆，请参与者找出缺少排练单的年份，观察是否把缺失记录误解为取消排练。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Keep two seasons visible above the record. Use a separate event level if several races share a year and venue. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/automotive/ferrari/DESIGN.md).

记录上方并列两季。同一赛季在同一场地有多场比赛时，增加场次层级。

## Design preservation · 视觉保护

Cinematic dark sequences alternate with bright editorial passages.

Use a season index to enter a story. Keep race dates and linked vehicle notes beside each chapter.

**Trade-off** — A continuous video timeline prevents direct access to a particular season.

## Read without playback

Let readers replace film with a chronological text index. Follow the selected season without starting playback.

Keep dates and written race records available independently of media loading. Preserve the season when the film fails or motion is reduced. Return from a record to the same year.

**交互取舍**　可直接切到赛季文字索引，换年份时标出当季记录，全程不自动播放。

## Match a circuit across years · 同赛道跨年查阅

1. Text archive replaces the illustrative still with a season index. Retain the selected year, open sheet and comparison. No playback is required.
2. Choosing a year updates the archive reference, grid and pit log together. Keep the sheet open when switching years. A missing log cannot establish how many stops occurred.
3. The first switch to 1984 reveals both seasons unless the reader has already set a preference. Keep the current row marked. Closing the comparison is sticky across year changes. Escape closes the focused disclosure.

### 中文操作规则

1. 文字档案用赛季索引替换示意图。保留所选年份、记录和对照区的展开状态，全程无需播放。
2. 换年时档案编号、发车排位和进站记录一起更新，已展开的档案保持展开。缺失记录无法说明进站次数。
3. 首次切到 1984 年展示两季对照，已有手动选择时沿用该选择。标出当前年份，主动关闭后换年不再展开。Escape 收起当前聚焦的展开项。

[Example · 示例实现](../../../examples/gallery/ferrari.js) · [Browser checks · 浏览器验证](../../../tests/ferrari.mjs)

## Acceptance

Jump to an earlier season with media paused and locate its race notes without playback.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ferrari`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **1984 season** and check for **Monza · 1984**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Text archive**. Look for **Season index**.
3. Use **Show film still** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ferrari) · [Profile](../../../profiles/automotive/ferrari.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

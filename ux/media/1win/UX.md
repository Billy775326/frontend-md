# 1win · Follow a live fixture board

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md?plain=1#L286) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md?plain=1#L348)

**给参与者的任务**　你在关注二号场地。其他场次比分变动后，如何确定你看的仍是原来的比赛？

## 实时赛程跟踪 · User decision

A spectator following one pitch needs to stay on that fixture when another score changes.

**体验目标**　深色密集赛程用文字配状态色，比分刷新后固定当前赛事与焦点。

## Journey · 操作路径

**试走路径**　刷新比分，锁定二号场地，重放开场数据，确认关注对象没有跟随名次移动。

`Refresh scores` → `Follow pitch 02` → `Replay scores`

After **Follow pitch 02** look for `Pitch 02`.

## Transfer and evaluation · 迁移与验证

Ask a spectator to follow City, let Union score on another pitch and reconnect after a feed gap. If they quote the newest row as City’s result or mistake the held score for a live one, revisit the match anchor and freshness label. 请观众关注 City，在另一场 Union 进球后模拟断线并重连。若把最新一行误认成 City 的比分，或把保留值当成实时结果，应调整场次标识和时效提示。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Update the compact score in place under the event name. A rescheduled fixture needs explicit confirmation before carrying a selection to a new event ID. See [score, feed and control states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/1win/DESIGN.md).

比分原位更新，改期换赛事号先确认选择。

## Design preservation · 视觉保护

Dense near-black rails use heavy type with green and blue signals.

For a read-only score board, anchor the chosen match and pair live indicators with text and update time.

**Trade-off** — Automatic rail rotation moves a match away while someone is reading it.

## Follow a live fixture

Follow one fixture by pitch ID through a score update. Let the reader isolate City and Park without losing the surrounding schedule.

Key updates by fixture and timestamp. Ignore older scores and mark data gaps in text. Keep the selected pitch in view after reordering and announce its score once.

**交互取舍**　按场次锁定 02 号球场，比分刷新后保留关注对象，退出后恢复全场赛程。

## Following a fixture through a feed gap · 关注场次与断线恢复

1. Select a fixture by its match ID. Pitch 02 identifies City and Park for this exhibition. Update the scoreboard and timeline together. Show No goals yet for Vale before the first goal. Switching between activity and pitch order preserves the selected match.
2. Refresh scores loads the next local snapshot. Sort by update time unless the spectator chose pitch order. Accept a newer reading for each match once. The 18:42:12 report for City arrives after the 18:42:32 equalizer and must leave the score at 2–2. Replay scores explicitly restores the opening snapshot.
3. Follow isolates the chosen row while leaving compact results for the other pitches. Keep the row in place when the latest activity changes. Before refresh, Ctrl + Enter on a fixture refreshes with keyboard focus on that match. Announce the selected result through one status region. All fixtures restores the chosen sort.
4. Simulate feed loss preserves the score and time, marks the data as stale and focuses Reconnect. On reconnect, apply the latest snapshot once. Do not duplicate the equalizer or move the spectator to the most recently updated pitch. All scores and feed events are simulated locally.

### 中文操作规则

1. 用赛事 ID 保留选择。此次表演赛二号场地对应 City 与 Park。选择时同步切换比分牌和进球记录。Vale 首次失球前显示暂无进球。按动态或场地排序均保留选中的比赛。
2. 刷新加载下一组本地记录。默认按更新时间排序，观众也可指定按场地排序。每场只接纳更新的读数。City 的 18:42:12 消息晚于 18:42:32 扳平消息抵达，比分仍为 2 比 2。只有主动重放才恢复初始快照。
3. 关注后仅保留一行完整赛程，其他场地保留简略结果。动态顺序变化时关注行位置不动。刷新前在赛程行按 Ctrl + Enter，刷新后焦点留在该场。一个状态区域播报所选比分。返回全部时恢复用户的排序。
4. 模拟断线保留比分与时间，标记数据可能过期，焦点移至重连。重连时只应用一次最新快照，扳平进球不重复，关注对象不跳至最新更新的场次。比分和数据事件全部在本地模拟。

[Example · 示例实现](../../../examples/gallery/1win.js) · [Browser checks · 浏览器验证](../../../tests/1win.mjs)

## Acceptance

Update three scores while one fixture has focus. Its position and focus stay stable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#1win`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Refresh scores** and check for **Orchard 2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Follow pitch 02**. Look for **Pitch 02 · 63′**.
3. Use **All fixtures** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-1win) · [Profile](../../../profiles/media/1win.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

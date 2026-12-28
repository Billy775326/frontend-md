# VoltAgent · Inspect agent events

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L357) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L415)

**给参与者的任务**　你正在读一次超时，后面还有日志到达。读完怎样追上最新事件，期间漏了几条？

## 智能体事件排查 · User decision

An on-call engineer needs to read one timeout while the event stream continues.

**体验目标**　深色日志用亮绿定位当前事件，查看旧失败时暂停跟随并提示新增数量。

## Journey · 操作路径

**试走路径**　暂停定位超时，只看失败，取消筛选再恢复跟随。

`Pause and inspect` → `Failures only` → `All events` → `3 newer events · Resume`

After **Failures only** look for `1 timeout`.

## Transfer and evaluation · 迁移与验证

Ask the operator what stopped, which event is missing and how many events the incident file will contain. If they confuse pausing the view with disconnecting the importer, separate the two status messages further. A production stream also needs a durable cursor, a retention window and a backfill source.

请排查人员说明暂停的是哪一部分、缺了哪条、导出会包含几条。若误把暂停跟随理解为采集停止，应进一步区分两种状态。接入实流还需要持久化游标、保留期限和补取来源。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Offer resume at the green event marker, with the unread count beside it. During incident export, freeze the selected interval even after following resumes. See [console states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/voltagent/DESIGN.md).

在事件处恢复跟随，导出时锁定选中区间。

## Design preservation · 视觉保护

An electric-green accent on near-black surfaces and editor mockups support concentrated log reading.

Reserve green for the selected trace cursor. Pair each event with an explicit outcome and pause following the live tail during inspection.

**Trade-off** — Coloring every successful event green overwhelms the current selection.

## Read a busy stream

Isolate the failure line without consuming buffered events. Preserve the pause state and show the newer count while the filter is active.

Pause automatic following when a reader inspects a historical event. Buffer newer events and announce their count once per batch. Preserve the selected event on reconnect and mark gaps explicitly. Keep Resume reachable above a scrolling log.

**交互取舍**　单独查失败行时保留暂停位置和新事件计数，恢复跟随后仍可切回完整日志。

## Replay rules · 回放约定

1. Both editions start at event #3 in the same local replay. Pause selects the 900 ms fetch timeout at #2. Selecting a row pins that row instead. The first connected inspection delivers #4–6 to a waiting batch. Keep the detail anchored and announce the count together with the connection state.
2. In the enhanced console, filtering changes the list only. Preserve the anchor and buffered IDs. If the selected row falls outside the filter, say which row is hidden. Compare the timeout and its 248 ms retry on the same scale. Escape collapses event JSON and restores focus to the disclosure.
3. Simulate a disconnect while paused. Keep the last timestamp and payload. Reconnect replays overlapping IDs and receives #8 ahead of #7. Deduplicate by run and event ID and show the gap. Recover #7 without moving the cursor. Resume clears the filter, merges in order, clears the waiting count and follows the latest event.
4. Capture copies all rows matching the filter, including rows outside the scroll window. Exclude buffered events and record their count. Download the same JSON after resuming or replaying. Capturing again replaces the snapshot. Gallery Reset or a page reload clears it.
5. This is a deterministic replay. It contains no live connection or background polling. The sequence is triggered by inspection and connection controls. Production reconnects require server-side replay and separate checks for expired offsets.

1. 两版从本地回放的第 3 条开始。暂停默认定位到第 2 条 900 毫秒超时，点其他行则固定该行。连接正常时，第一次查看会收到第 4 至 6 条，统一放入缓冲区。选中事件保持不动，等待数量与连接状态一起播报。
2. 体验版筛选只改变列表，保留选中项和缓冲记录。若选中项不在筛选结果中，提示其编号。超时与 248 毫秒的重试在同一标尺下比较。Esc 收起 JSON 后焦点回到展开按钮。
3. 暂停时模拟断线，保留最后时间和事件内容。重连会重复投递部分编号，并先收到第 8 条。按运行和事件编号去重，标出缺失的第 7 条。补取时保持阅读位置。恢复跟随后清除筛选，按序合并，清空等待数并定位到末条。
4. 截取当前筛选结果的全部记录，包括滚动区外的行。缓冲中的事件只记录数量。恢复跟随或重新回放后仍能下载原快照。再次截取替换快照，图库重置或刷新清空快照。
5. 示例由查看和连接操作驱动，无后台轮询或真实连接。生产环境还需验证服务端补取与历史过期。

## Acceptance

Pause on an older failure and append new events. Selection stays fixed and a count offers a way back to live output.

Capture only #2. Reconnect while paused and check for four waiting events. Recover #7 for five waiting events. Resume and verify that #1–8 appear once each. Download the snapshot and verify that it still contains only #2. See [browser checks](../../../tests/voltagent.mjs).

筛选并截取第 2 条。暂停时重连，应有 4 条等待记录。补回第 7 条后增至 5 条。恢复跟随后第 1 至 8 条各出现一次。下载快照仍应只有第 2 条。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#voltagent`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Pause and inspect** and check for **3 newer events**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Failures only**. Look for **1 timeout**.
3. Use **All events** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-voltagent) · [Profile](../../../profiles/ai/voltagent.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

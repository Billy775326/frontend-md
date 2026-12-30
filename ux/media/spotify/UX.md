# Spotify · Reorder a playback queue

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L143) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L85)

**给参与者的任务**　保持当前曲目播放，把 Echo 放到下一首。还原队列后播放进度变了吗？

## 播放队列排序 · User decision

A listener wants Echo next without restarting Orbit.

**体验目标**　深色队列固定当前播放栏，调整下一首不打断播放进度。

## Journey · 操作路径

**试走路径**　缩起播放器，把 Echo 提到下一首，撤销后检查播放位置。

`Compact player` → `Move Echo to next` → `Undo move`

After **Move Echo to next** look for `01:12` · After **Undo move** look for `01:12`.

## Transfer and evaluation · 迁移与验证

Ask the listener to queue a second Echo and move only the copy. Trigger the end of Orbit before undo. Check which entry starts and whether the queue offers an outdated undo. For podcasts, keep chapter position with the playing episode.

让听者再排入一次 Echo，只移动副本。撤销前让 Orbit 结束，核对实际开始播放的条目以及旧撤销是否还在。迁移到播客时，章节位置应归属于正在播放的单集。

## Control choice and limits · 控件与适用边界

[Queue decisions · 队列处理](../../../patterns/tables/queue.md)　Separate upcoming entries from the fixed transport. Provide a named move action on each eligible row and an undo for the latest order. For longer queues add a position chooser with an accessible numeric destination. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/spotify/DESIGN.md).

后续条目和固定播放栏分开。可移动的行提供带曲名的操作，只撤销最近一次排序。长队列可增加能输入目标序号的位置选择。

## Design preservation · 视觉保护

Album artwork supplies color within layered near-black surfaces.

Keep the current track and transport fixed while reordering upcoming tracks. Offer keyboard move actions.

**Trade-off** — Moving the active player together with the list can interrupt control of playback.

## Preserve playback during reorder

Use a compact now-playing view while rearranging the queue. Preserve the playhead and cover identity throughout an undo.

Identify queue entries separately from tracks so duplicates can move independently. After a failed reorder restore the prior queue and keep playback running. Offer move buttons for keyboard users.

**交互取舍**　折叠封面后仍保留当前曲目与进度，重排或撤销只更新接下来播放的歌曲。

## Evening walk · 晚间试听

1. Orbit opens paused at a fictional cue of 01:12. Play starts the local excerpt. The clock adds elapsed playback to that cue. The bar measures only the excerpt.
2. Move Echo before Iris. Undo restores both entries without replacing the audio element. Compact player hides only the large art. Test during playback and at a paused position.
3. In UX, queue Echo again. The copy has its own entry identity. Fail the next move locally to check the previous order, focus and playhead. Repeat the move to retry.
4. Advance with Next track or let the excerpt end. Consume the current head of the queue and retire its undo. If a focused queue action disappears, return focus to the transport. A paused skip stays paused. At the end, disable Next track and allow a replay.

### 中文操作规则

1. Orbit 从模拟曲目位置 01:12 暂停开始。点击播放才启动本地片段。时钟显示起点加实际播放时长，进度条仅表示试听片段。
2. 将 Echo 提到 Iris 前面。撤销恢复两条记录，不替换音频元素。紧凑播放器只收起大封面。分别在播放中和暂停时验收。
3. UX 版可再次排入 Echo。副本有独立的队列标识。模拟下一次移动失败，检查原顺序、焦点和播放位置，重复操作即可重试。
4. 主动切歌或自动播完后，按新顺序取队首并撤下旧撤销。若焦点所在操作消失，焦点移回播放按钮。暂停时切歌仍保持暂停。队列结束后禁用下一首，允许重播。

[Example · 示例实现](../../../examples/gallery/spotify.js) · [Browser checks · 浏览器验证](../../../tests/spotify.mjs)

## Acceptance

Move the last item to next and verify the current track and playhead continue unchanged.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#spotify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Move Echo to next** and check for **Next · Echo**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compact player**. Look for **Now playing · Orbit**.
3. Use **Expand cover** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-spotify) · [Profile](../../../profiles/media/spotify.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

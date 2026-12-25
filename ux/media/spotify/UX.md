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

For podcast queues store playback independently of queue position. Ask what plays now and what comes next.

## Control choice and limits · 控件与适用边界

[Queue decisions · 队列处理](../../../patterns/tables/queue.md)　Keep the play bar fixed while reordering the dark queue. When a track ends mid-move, resolve the next item by queue entry ID.

移动队列不中断播放，切歌时按队列条目标识核对。

## Design preservation · 视觉保护

Album artwork supplies color within layered near-black surfaces.

Keep the current track and transport fixed while reordering upcoming tracks. Offer keyboard move actions.

**Trade-off** — Moving the active player together with the list can interrupt control of playback.

## Preserve playback during reorder

Use a compact now-playing view while rearranging the queue. Preserve the playhead and cover identity throughout an undo.

Identify queue entries separately from tracks so duplicates can move independently. After a failed reorder restore the prior queue and keep playback running. Offer move buttons for keyboard users.

**交互取舍**　折叠封面后仍保留当前曲目与进度，重排或撤销只更新接下来播放的歌曲。

## Acceptance

Move the last item to next and verify the current track and playhead continue unchanged.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#spotify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Move Echo to next** and check for **Next · Echo**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compact player**. Look for **Now playing · Orbit**.
3. Use **Expand cover** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-spotify) · [Profile](../../../profiles/media/spotify.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

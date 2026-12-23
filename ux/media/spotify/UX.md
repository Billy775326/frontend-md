# Spotify · Reorder a playback queue

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L143) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L85)

**播放队列排序**　深色队列固定当前播放栏，调整下一首不打断播放进度。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#spotify`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Move Echo to next** and check for **Next · Echo**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compact player**. Look for **Now playing · Orbit**.
3. Use **Expand cover** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-spotify) · [Profile](../../../profiles/media/spotify.md) · [All UX specs](../../README.md#media)

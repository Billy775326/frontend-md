# Spotify · Reorder a playback queue

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md)

**播放队列排序** — 深色队列固定当前播放栏，调整下一首不打断播放进度。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Current track mixed with upcoming items · 播放中的曲目混在待播列表里

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Spotify · Current track mixed with upcoming items](../../docs/gallery/spotify-before.png) | ![Spotify · Move Echo to next](../../docs/gallery/spotify-ui.png) | ![Spotify · Next · Echo](../../docs/gallery/spotify-ux.png) |

**Try · 试一试**　`Move Echo to next` → `Next · Echo`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-spotify)

<!-- gallery:end -->

## Visual evidence

Album artwork supplies color within layered near-black surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L143) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L85)

## Proposed interaction

Keep the current track and transport fixed while reordering upcoming tracks. Offer keyboard move actions.

## Trade-off

Moving the active player together with the list can interrupt control of playback.

## Acceptance case

Move the last item to next and verify the current track and playhead continue unchanged.

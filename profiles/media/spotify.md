# Spotify · Reorder a playback queue

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md)

**播放队列排序** — 深色队列固定当前播放栏，调整下一首不打断播放进度。

## Visual evidence

Album artwork supplies color within layered near-black surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L143) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spotify/DESIGN.md?plain=1#L85)

## Proposed interaction

Keep the current track and transport fixed while reordering upcoming tracks. Offer keyboard move actions.

## Trade-off

Moving the active player together with the list can interrupt control of playback.

## Acceptance case

Move the last item to next and verify the current track and playhead continue unchanged.

# Playback and time · 播放与时间定位

[All patterns · 交互模式](../README.md) · [Runway · Trim a video shot](../../ux/ai/runwayml/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Use a playhead for inspection over time. Distinguish a preview position from committed boundaries and the timestamp of a comment. Provide the current unit beside each keyboard adjustment.

## Behavior

A new source stops the old preview. Carry position only across compatible time bases and durations. Give unavailable segments a reason. Keep status or captions readable without playback.

## Test the boundary

Seek while drafting, shorten the clip and switch sources. Check the draft anchor, active range, keyboard step and single active preview.

## 适用条件与验收

区分播放位置、剪辑边界与批注锚点。换源停旧预览，时间基准与时长兼容才沿用位置。起草后拖动、缩短、换源，核对归属和步长。

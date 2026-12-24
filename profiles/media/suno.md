# Suno · Compare generated takes

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md)

**生成歌曲多版本试听** — 深色试听区按提示词归组，切换短版本时校正进度并停止旧音频。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/suno/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-suno) · [Run locally · 离线试用](../../examples/gallery/README.md)

A songwriter switching takes needs a valid time inside the shorter recording.

**Same action · 同一步操作**　`Take B` → `Clamped to 00:24`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Suno · DESIGN.md](../../docs/gallery/suno-design.png)](../../docs/gallery/suno-design.png) | [![Suno · DESIGN.md + UX.md](../../docs/gallery/suno-design-ux.png)](../../docs/gallery/suno-design-ux.png) |

Offer a common zero point for auditioning takes of unequal length. Restore the original listening position only within the current duration. 从同一起点比对两段试听，返回原进度时限制在当前版本时长内。

### Try it · 试一试

**给参与者的任务**　把试听从长版本换成短版本。刚才的位置还有效吗？从头听过后能回到哪里？

**试走路径**　切到短版本，核对播放头截断位置，从头试听，再恢复进度。

`Take B` → `Audition from start` → `Restore playhead`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Audition from start` → `00:00 / 01:00`　·　Undo / 返回　`Restore playhead`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 03. Control selection](../../UX.md#03-control-selection)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L941) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L139) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L169) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L102)

</details>

<!-- gallery:end -->

## Visual evidence

Ivory pills sit on a dark listening surface with expressive cover art.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L639) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L703)

## Proposed interaction

Group takes by prompt. Synchronize a single playback position across candidates and keep the chosen take labeled.

## Trade-off

Independent auto-playing cards prevent meaningful listening comparisons.

## Acceptance case

Switch to a shorter take beyond its end. Show the adjusted position and stop the old audio.

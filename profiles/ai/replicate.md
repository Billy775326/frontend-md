# Replicate · Reproduce an inference result

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md)

**推理结果复现** — 代码框绑定图片生成时的参数快照，更改种子后仍能复现旧结果。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Live edits obscure saved inputs · 当前输入与生成参数混在一起

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Replicate · Live edits obscure saved inputs](../../docs/gallery/replicate-before.png) | ![Replicate · Change seed to 92](../../docs/gallery/replicate-ui.png) | ![Replicate · Unsaved seed 92](../../docs/gallery/replicate-ux.png) |

**Try · 试一试**　`Change seed to 92` → `Unsaved seed 92`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-replicate)

<!-- gallery:end -->

## Visual evidence

Warm paper, monospaced code wells and square example images make parameters and outputs easy to pair.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L404) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L459)

## Proposed interaction

Bind each preview to a frozen input snapshot. Offer a copyable invocation for that snapshot and mark subsequent edits as pending.

## Trade-off

A live code block bound only to current controls can misrepresent an earlier result.

## Acceptance case

Change the seed after generation. Copying the previous run still yields its original seed and version.

# Replicate · Reproduce an inference result

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md)

**推理结果复现** — 代码框绑定图片生成时的参数快照，更改种子后仍能复现旧结果。

## Visual evidence

Warm paper, monospaced code wells and square example images make parameters and outputs easy to pair.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L404) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L459)

## Proposed interaction

Bind each preview to a frozen input snapshot. Offer a copyable invocation for that snapshot and mark subsequent edits as pending.

## Trade-off

A live code block bound only to current controls can misrepresent an earlier result.

## Acceptance case

Change the seed after generation. Copying the previous run still yields its original seed and version.

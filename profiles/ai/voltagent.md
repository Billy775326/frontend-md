# VoltAgent · Inspect agent events

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md)

**智能体事件排查** — 深色日志用亮绿定位当前事件，查看旧失败时暂停跟随并提示新增数量。

## Visual evidence

An electric-green accent on near-black surfaces and editor mockups support concentrated log reading.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L357) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L415)

## Proposed interaction

Reserve green for the selected trace cursor. Pair each event with an explicit outcome and pause following the live tail during inspection.

## Trade-off

Coloring every successful event green overwhelms the current selection.

## Acceptance case

Pause on an older failure and append new events. Selection stays fixed and a count offers a way back to live output.

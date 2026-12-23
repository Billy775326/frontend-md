# Tesla · Resume a vehicle configuration

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md)

**车辆配置续选** — 全屏展台固定简短摘要，回到首步修改后保留兼容的后续选择。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Corrections require restarting · 修改配置需要重新开始

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Tesla · Corrections require restarting](../../docs/gallery/tesla-before.png) | ![Tesla · Edit finish](../../docs/gallery/tesla-ui.png) | ![Tesla · Finish options](../../docs/gallery/tesla-ux.png) |

**Try · 试一试**　`Edit finish` → `Finish options`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-automotive)

<!-- gallery:end -->

## Visual evidence

A full-viewport showroom image and sparse interface keep focus on one configuration step.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L160) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L83)

## Proposed interaction

Anchor a compact summary beside the next step. Provide direct links back to earlier choices without restarting.

## Trade-off

A single forward-only sequence makes late corrections expensive.

## Acceptance case

Return to the first choice from review, change it and verify compatible later options survive.

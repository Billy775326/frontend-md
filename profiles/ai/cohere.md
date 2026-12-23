# Cohere · Compare retrieval experiments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md)

**检索实验对比** — 深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — The dataset is missing · 分数缺少数据集范围

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Cohere · The dataset is missing](../../docs/gallery/cohere-before.png) | ![Cohere · Support tickets](../../docs/gallery/cohere-ui.png) | ![Cohere · Run B unavailable](../../docs/gallery/cohere-ux.png) |

**Try · 试一试**　`Support tickets` → `Run B unavailable`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-cohere)

<!-- gallery:end -->

## Visual evidence

Mineral cards and deep green bands divide the white editorial field. A research table supplies a denser comparison surface.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L284) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L334)

## Proposed interaction

Use one band to identify the dataset, then align model scores underneath. Select two runs to inspect mismatched results.

## Trade-off

Cards with independent scales can make small improvements look large.

## Acceptance case

Change the dataset while comparing two runs. Incompatible scores disappear and the new dataset is named.

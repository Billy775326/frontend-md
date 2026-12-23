# Cohere · Compare retrieval experiments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md)

**检索实验对比** — 深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L37) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L34)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Cohere · DESIGN.md](../../docs/gallery/cohere-design.png)](../../docs/gallery/cohere-design.png) | [![Cohere · DESIGN.md + UX.md](../../docs/gallery/cohere-design-ux.png)](../../docs/gallery/cohere-design-ux.png) |

Filter rows while keeping Evaluation setup nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Evaluation setup。无匹配时可清除条件，恢复原列表。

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

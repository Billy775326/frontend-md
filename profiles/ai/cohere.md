# Cohere · Compare retrieval experiments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md)

**检索实验对比** — 深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L37) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L3)

[UX.md · 体验设计与取舍](../../ux/ai/cohere/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L20)

A retrieval lead must decide whether a win on manuals warrants switching the support index.

**给参与者的任务**　团队想用手册检索的获胜方案处理客服工单。根据现有实验，你会怎么建议？

**试走路径**　比较手册召回率，切到工单，解释为什么没有赢家，再切回核对分差。

Both images follow **Support tickets**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L17)　`Compare recall` → `Support tickets` → `Product manuals`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Cohere · DESIGN.md](../../docs/gallery/cohere-design.png)](../../docs/gallery/cohere-design.png) | [![Cohere · DESIGN.md + UX.md](../../docs/gallery/cohere-design-ux.png)](../../docs/gallery/cohere-design-ux.png) |

**UX.md**　`Compare recall` → `3 percentage points`　·　Undo / 返回　`Hide difference`

Compute a difference only across matched evaluation sets. On a dataset switch, retire the previous delta as soon as one run is missing. 仅在同一评测集上计算召回率差值。切到工单集时取消差值，缺测不能算零分。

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

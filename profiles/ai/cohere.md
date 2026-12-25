# Cohere · Compare retrieval experiments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md)

**检索实验对比** — 深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/cohere/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-cohere) · [Run locally · 离线试用](../../examples/gallery/README.md)

A retrieval lead must decide whether a win on manuals warrants switching the support index.

**Same action · 同一步操作**　`Support tickets` → `Run B unavailable`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Cohere · DESIGN.md](../../docs/gallery/cohere-design.png)](../../docs/gallery/cohere-design.png) | [![Cohere · DESIGN.md + UX.md](../../docs/gallery/cohere-design-ux.png)](../../docs/gallery/cohere-design-ux.png) |

Check the query set before loading a run. Trace a lead in overall recall to the topic where that run misses more answers. 载入结果前先核对查询集。总分领先时，指出漏答更多的主题，让评测人员逐条核对示例排名。

### Try it · 试一试

**给参与者的任务**　团队想用手册检索的获胜方案处理客服工单。根据现有实验，你会怎么建议？

**试走路径**　对比手册，切到客服工单核对缺测，再返回手册查看总分领先的方案在哪个主题落后。

`Compare recall` → `Support tickets` → `Product manuals` → `Inspect account access ↓`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare recall` → `3 percentage points`　·　Undo / 返回　`Hide difference`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L37) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/cohere.js#L135) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L20) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L17)

</details>

<!-- gallery:end -->

## Visual evidence

Mineral cards and deep green bands divide the white editorial field. A research table supplies a denser comparison surface.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L284) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L334)

## Proposed interaction

Keep the dataset switch in the green band. Compare two runs on a shared scale and open a topic to see where the expected answer ranked.

## Trade-off

Cards with independent scales can make small improvements look large.

## Acceptance case

Switch to tickets, reject a mismatched result and load Tickets v2. Verify that Run B leads overall but finds fewer account access answers. Unload it and check that its score disappears from both the page and CSV.

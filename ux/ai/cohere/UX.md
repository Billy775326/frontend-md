# Cohere · Compare retrieval experiments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L284) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L334)

**给参与者的任务**　团队想用手册检索的获胜方案处理客服工单。根据现有实验，你会怎么建议？

## 检索实验对比 · User decision

A retrieval lead must decide whether a win on manuals warrants switching the support index.

**体验目标**　深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。

## Journey · 操作路径

**试走路径**　比较手册召回率，切到工单，解释为什么没有赢家，再切回核对分差。

`Compare recall` → `Support tickets` → `Product manuals`

After **Support tickets** look for `No paired score` · After **Product manuals** look for `3 percentage points`.

## Transfer and evaluation · 迁移与验证

For clinical benchmarks match cohorts before showing a rank. Count how often an absent score gets read as zero.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Let the green dataset heading own the metric selector. If query populations differ, replace the winner with coverage counts before the reader can switch indexes.

指标归属数据集。样本不齐时先看覆盖量，取消排名。

## Design preservation · 视觉保护

Mineral cards and deep green bands divide the white editorial field. A research table supplies a denser comparison surface.

Use one band to identify the dataset, then align model scores underneath. Select two runs to inspect mismatched results.

**Trade-off** — Cards with independent scales can make small improvements look large.

## Prevent false rankings

Compute a difference only across matched evaluation sets. On a dataset switch, retire the previous delta as soon as one run is missing.

Key results by dataset revision, metric and run. Clear old cells on a switch and reject late results from the previous dataset. Keep row labels and query counts legible when space is tight. A missing run gets a reason and a way to evaluate it.

**交互取舍**　仅在同一评测集上计算召回率差值。切到工单集时取消差值，缺测不能算零分。

## Acceptance

Change the dataset while comparing two runs. Incompatible scores disappear and the new dataset is named.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cohere`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Support tickets** and check for **Run B unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare recall**. Look for **3 percentage points**.
3. Use **Hide difference** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cohere) · [Profile](../../../profiles/ai/cohere.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

# Cohere · Compare retrieval experiments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L284) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L334)

**检索实验对比**　深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cohere`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Support tickets** and check for **Run B unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare recall**. Look for **3 percentage points**.
3. Use **Hide difference** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cohere) · [Profile](../../../profiles/ai/cohere.md) · [All UX specs](../../README.md#ai)

# Ramp · Resolve missing receipts

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L350) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L412)

**给参与者的任务**　火车票已上传，酒店凭据失败。再次处理后为什么失败列表空了？

## 缺失凭据补交 · User decision

A traveler wants to retry one failed upload without touching receipts that already succeeded.

**体验目标**　亮色入口跟随当前费用，上传进度按记录显示，失败单独重试。

## Journey · 操作路径

**试走路径**　筛选失败收据，重试酒店发票，查看空结果，再还原失败场景。

`Failed receipts only` → `Retry hotel` → `Replay upload`

After **Retry hotel** look for `No failures left` · After **Replay upload** look for `1 file`.

## Transfer and evaluation · 迁移与验证

In document intake preserve successful files. Ask why the list emptied and whether any receipts were deleted.

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Anchor attachment progress to the expense row. Before retrying a timed-out upload, check whether the receipt already exists for that expense.

费用行内显示进度，超时重传前先查凭据是否已存在。

## Design preservation · 视觉保护

Neutral stone surfaces and one acid-lime action give a queue a clear next step.

Filter expenses missing evidence and attach a receipt to the selected charge. Show upload progress within that record.

**Trade-off** — A single undifferentiated upload area risks attaching files to the wrong expense.

## Retry only failed files

Filter the queue to failed files while retaining the affected expense. On successful retry replace the empty queue with an explicit completion state.

Show upload status per expense. If the queue refreshes during retry retain the file association by expense ID. A completed row must not expose another retry action.

**交互取舍**　只处理失败的酒店凭证，重试成功时显示队列已清空，退出筛选核对火车票。

## Acceptance

Start two uploads, fail one and retry it. Only the intended record changes.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ramp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Retry hotel** and check for **Hotel receipt attached**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Failed receipts only**. Look for **1 file needs attention**.
3. Use **Show all expenses** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ramp) · [Profile](../../../profiles/finance/ramp.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

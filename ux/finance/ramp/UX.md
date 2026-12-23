# Ramp · Resolve missing receipts

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L350) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L412)

**缺失凭据补交**　亮色入口跟随当前费用，上传进度按记录显示，失败单独重试。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ramp`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Retry hotel** and check for **Hotel receipt attached**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Failed receipts only**. Look for **1 file needs attention**.
3. Use **Show all expenses** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ramp) · [Profile](../../../profiles/finance/ramp.md) · [All UX specs](../../README.md#finance)

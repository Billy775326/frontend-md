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

Ask the traveler to recover a lost reply and explain why the filtered queue emptied. If they think the train ticket was submitted again, compare the attempt counts and original attachment IDs. 请旅客处理回执丢失并解释筛选结果为何清空。若误以为火车票也被再次提交，请对照尝试次数和原附件对应的费用号。

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Anchor attachment progress to the expense row. Before retrying a timed-out upload, check whether the receipt already exists for that expense. See [expense, progress and recovery states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/ramp/DESIGN.md).

费用行内显示进度，超时重传前先查凭据是否已存在。

## Design preservation · 视觉保护

Neutral stone surfaces and one acid-lime action give a queue a clear next step.

Filter expenses missing evidence and attach a receipt to the selected charge. Show upload progress within that record.

**Trade-off** — A single undifferentiated upload area risks attaching files to the wrong expense.

## Retry only failed files

Filter the queue to failed files while retaining the affected expense. On successful retry replace the empty queue with an explicit completion state.

Show upload status per expense. If the queue refreshes during retry retain the file association by expense ID. A completed row must not expose another retry action.

**交互取舍**　只处理失败的酒店凭证，重试成功时显示队列已清空，退出筛选核对火车票。

## Partial success and uncertain delivery · 部分成功与回执未确认

1. Open the simulated two-file result. Keep rail.pdf on EX-314 at one upload attempt. Only stay.pdf on EX-729 failed. Receipt previews return focus to their own filenames.
2. Retry only the failed hotel file. With Pause retry at 60% enabled, keep the progress on EX-729 through list reordering and a trip report visit. Cancel retains the file for a fresh attempt. Resume completes the current attempt.
3. Simulate lost reply completes the sample transfer without its acknowledgment. Replace retry with Check attachment. Resolve the recorded expense ID and show the existing attachment without increasing the attempt count.
4. The UX filter keeps the hotel visible until its outcome is known. On success focus Show all expenses and explain the empty result. In the full list distinguish verification from uploading again. Replay upload restores the original partial result.

### 中文操作规则

1. 打开模拟的双文件上传结果。EX-314 的 rail.pdf 保持一次尝试，仅 EX-729 的 stay.pdf 失败。关闭预览后焦点回到对应文件名。
2. 仅重试酒店文件。启用 60% 暂停后，刷新排序、查看行程报告都让进度留在 EX-729。取消后保留文件供下一次尝试，继续则完成当前尝试。
3. 模拟回执丢失时，样例接收端已保存文件。用核查附件替代重试。核对保存的费用号，显示已有附件且不增加尝试次数。
4. 体验版筛选后保留酒店项直至结果明确。成功后焦点回到显示全部费用按钮，并解释空结果。完整列表区分核查已有附件和再次上传。重放恢复最初的部分成功状态。

[Example · 示例实现](../../../examples/gallery/ramp.js) · [Browser checks · 浏览器验证](../../../tests/ramp.mjs)

## Acceptance

Start two uploads, fail one and retry it. Only the intended record changes.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ramp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Retry hotel** and check for **Hotel receipt attached**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Failed receipts only**. Look for **1 file needs attention**.
3. Use **Show all expenses** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ramp) · [Profile](../../../profiles/finance/ramp.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

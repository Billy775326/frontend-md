# Square · Issue an itemized receipt

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L538)

**给参与者的任务**　客人又加一杯咖啡。小票应有几件商品、几行明细、合计多少？

## 明细收据生成 · User decision

A cashier changing the quantity needs the receipt preview to match the current basket.

**体验目标**　衬线店名与明细分层，预览后选择打印或电子送达，数量修改同步更新。

## Journey · 操作路径

**试走路径**　先预览小票，加一杯咖啡，核对数量与金额，再减回。

`Print preview` → `Add one coffee` → `Remove extra coffee`

After **Add one coffee** look for `3 items` · After **Remove extra coffee** look for `2 items`.

## Transfer and evaluation · 迁移与验证

Ask how many products to hand over after adding one coffee. If the answer is two because the receipt has two lines, revise the item count placement. 请收银员指出加一杯咖啡后应交付多少件商品。若因小票只有两行而答成两件，应调整件数位置。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Let the receipt preview own delivery options beneath the serif shop name. Changing quantity invalidates the previous delivery preview. See [register, receipt and paper jam states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/squareup/DESIGN.md).

收据预览内选送达方式，改数量后更新待发内容。

## Design preservation · 视觉保护

A display serif and geometric labels distinguish shop identity from line-item information.

Keep quantity, adjustments and totals aligned. Offer print and digital delivery after preview.

**Trade-off** — A separate receipt wizard repeats information already present in checkout.

## Verify receipt updates

Let the cashier check the print copy before handoff. Update line extensions, item count and total on each quantity change.

Recompute quantities and totals before offering delivery. If printing fails, keep the receipt ID and offer a reprint without creating another purchase. Keep amounts aligned at narrow widths.

**交互取舍**　预览打印小票，修改咖啡数量后件数、小计和总额同步重算。

## One order, two copies · 同一订单的两种副本

1. Start SC-018 with one $4 coffee and one $3 bun. Adding a coffee produces three items across two lines and an $11 total. Removing it restores two items and $7. Calculate in cents.
2. In the UX edition open the customer copy from Print preview or on the first adjustment. Update an open copy in place. After Back to register, keep the illustration visible through further edits until preview is requested again.
3. Print and digital output use the current order. In the UX edition show those actions with the preview. Any edit clears an earlier delivery result or reprint prompt. Close the output with its button or Escape and restore focus to the selected channel.
4. Jam next print interrupts one simulated print. Keep the order number and reviewed quantities. Reprint the same copy and verify that the order did not multiply. Both outputs are local simulations.

### 中文操作规则

1. SC-018 初始包含一杯 4 美元的咖啡和一个 3 美元的面包。加一杯后为三件、两行、合计 11 美元。减回后为两件、7 美元。以美分计算。
2. 体验版点击预览或首次调整数量时显示顾客小票。已展开时原位更新。主动返回收银台后继续修改仍保留插画，直到再次要求预览。
3. 打印和电子副本均使用当前订单。体验版在预览时提供这两个操作。修改后清除之前的交付结果或重印提示。关闭按钮或 Escape 退出成品弹窗，焦点回到对应操作。
4. 模拟卡纸只中断下一次打印，保留订单号和已核对的数量。重印同一副本并检查没有重复生成订单。两种输出都在本地模拟。

[Example · 示例实现](../../../examples/gallery/squareup.js) · [Browser checks · 浏览器验证](../../../tests/squareup.mjs)

## Acceptance

Adjust a quantity and compare the preview with the printed fixture. Line totals match.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#squareup`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Add one coffee** and check for **$11.00**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Print preview**. Look for **2 items**.
3. Use **Back to register** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-squareup) · [Profile](../../../profiles/finance/squareup.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

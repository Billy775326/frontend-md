# Oracle · Reconcile purchase records

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L512) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L588)

**给参与者的任务**　账单数量能否由收货凭证支持？请指出有争议的物品、数量和对应凭证。

## 采购单据核对 · User decision

An accounts clerk wants to reconcile a cable invoice with the quantity actually received.

**体验目标**　暖灰分层并排核对订单、收货与发票，展开差异仍保留原值。

## Journey · 操作路径

**试走路径**　只看例外，查看收货凭证，再关闭凭证核对缺口是否仍有四件。

`Only exceptions` → `Inspect mismatch` → `Close receipt`

After **Inspect mismatch** look for `Receipt R-12` · After **Close receipt** look for `4 cables`.

## Transfer and evaluation · 迁移与验证

Ask the clerk how many cables lack receipt support, then load the later delivery. Check for a reference to both receipts on line 01, without adding the three stands on line 02. 请核对员说明有多少条线缆缺少收货依据，再加载后续收货。观察能否指出第一行的两张凭证，并排除第二行的三个支架。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Align source values by purchase line across the warm panels. One invoice spanning several receipts needs a receipt breakdown before showing a variance. See [receipt states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/oracle/DESIGN.md).

三单按采购行对齐，多次收货先展开构成再判差异。

## Design preservation · 视觉保护

A ladder of warm grays separates nested records with minimal chromatic distraction.

Align order, receipt and invoice values. Expand a mismatch in place with its source document.

**Trade-off** — Separate tabs force operators to memorize amounts.

## Resolve partial receipts

Restrict reconciliation to rows with unequal quantities. Show the outstanding unit count beside each exception before inspecting its receipt.

Keep all three quantities labeled when rows reflow. If receipt lookup fails, preserve the mismatch and identifier. Return to the same order line after reviewing evidence.

**交互取舍**　只列出数量不一致的货品，带上差额再核对收货单，退出后恢复原清单。

## Match by line and delivery · 按行与批次核对

1. Purchase order PO-804 and invoice INV-308 refer to two lines. The first delivery records 12 cables and three stands on R-12. Compare each item separately. Sixteen cables were billed and four still need receiving evidence.
2. Only exceptions in the enhanced edition hides matched lines. If the open receipt belongs to a hidden line, close it. Keep the same receipt open when its line stays visible. Close receipt or Escape restores focus to the original line.
3. Load later delivery adds four cables on R-19. Close the previous detail before recomputing quantities. The exception list becomes empty. All items shows both lines. Inspect cables to select either receipt and check the sum.
4. Fail next receipt lookup affects one request for the selected document. Preserve the posted totals and reference. Retry that same receipt. The summary comes from the local receiving ledger, independently of whether the document detail loads.
5. All records are fictional. Switching snapshots cannot mutate an order, post a receipt, approve an invoice or initiate payment.

### 中文操作规则

1. 采购单 PO-804 与发票 INV-308 包含两行。首次收货 R-12 记录 12 条线缆和 3 个支架。按商品分别核对。已开票 16 条线缆，仍缺 4 条的收货依据。
2. 增强版的例外筛选隐藏匹配行。若当前凭证属于隐藏行则收起，否则保留原凭证。关闭或按 Esc 后聚焦原行操作。
3. 加载后续到货后，R-19 补入 4 条线缆。关闭原明细后重新汇总。例外列表变空，恢复全部商品可查看两行。展开线缆可选择任一批次并核对合计。
4. 模拟查询失败仅影响下一次所选凭证请求。保留入账合计与凭证号，重试定位到同一凭证。汇总来自本地收货台账，与凭证明细能否读取分开处理。
5. 所有记录均为虚构。切换样本不会修改订单、入账、审批发票或发起付款。

[Example · 示例实现](../../../examples/gallery/oracle.js) · [Browser checks · 浏览器验证](../../../tests/oracle.mjs)

## Acceptance

Expand a quantity mismatch and verify all three source values stay visible.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#oracle`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect mismatch** and check for **Receipt R-12**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Only exceptions**. Look for **4 cables outstanding**.
3. Use **All items** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-oracle) · [Profile](../../../profiles/infrastructure/oracle.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

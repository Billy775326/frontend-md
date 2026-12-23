# SCM / frePPLe · Purchase order status · 采购计划与入库

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

> When does completion imply a stock increase?　采购执行完成时，库存是否已经增加？

[frePPLe/frepple · 23f2924b](https://github.com/frePPLe/frepple/tree/23f2924b4978361597c660ad411ae989cbf38b52) · [File change · 文件变更 2026-10-21](https://github.com/frePPLe/frepple/commit/884aea0c58e3d296289a950e9ecfc655d98c6c44) · [Project reference · 项目参考](https://frepple.com/docs/current/model-reference/purchase-orders.html)

## Interaction proposals · 体验建议

### Order identity　订单定位

Stock urgency and supplier are separate columns.　库存紧急度与供应商分别成列。

[purchasing.py · L795–836](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/freppledb/input/views/purchasing.py#L795-L836)　`reference` `computed_color` `item` `location` `supplier`

**Proposal · 建议**　Keep reference visible horizontally and add text for urgency.　横向滚动时固定引用号，紧急度补文字。

### Ordering and receipt　发出与接收

Ordering and receipt dates have different column labels.　计划发出与接收是两列日期。

[purchasing.py · L837–858](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/freppledb/input/views/purchasing.py#L837-L858)　`startdate` `enddate` `quantity` `status`

**Proposal · 建议**　Show both labels when comparing delivery windows.　比较交货窗口时保留两种日期标签，避免只写开始和结束。

### Stock effect　库存影响

Completed means executed before the stock increase. Closed includes delivery and stock increase.　completed 表示已执行且尚未增加库存，closed 表示已交付且库存已增加。

[purchase-orders.rst · L29–44](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/doc/model-reference/purchase-orders.rst#L29-L44)　`proposed` `approved` `confirmed` `completed` `closed`

**Proposal · 建议**　Explain the stock consequence beside the status instead of relying on color.　状态旁直写库存影响，避免只凭颜色推断已入库。

**Verify in source · 源码复核**　Find the distinction between completed and closed in the model.　从模型定义解释 completed 与 closed 对库存的不同含义。

**Scope · 边界**　The model describes semantics. No supplier lead times are available.　模型描述状态语义，此处没有供应商实际交期。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![frePPLe · Purchase order status · 采购计划与入库 · DESIGN.md](design.png)

![frePPLe · Purchase order status · 采购计划与入库 · DESIGN.md + UX.md](design-ux.png)

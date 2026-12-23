# SCM / frePPLe · Purchase order status · 采购计划与入库

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

> When does completion imply a stock increase?　采购执行完成时，库存是否已经增加？

[frePPLe/frepple · 23f2924b](https://github.com/frePPLe/frepple/tree/23f2924b4978361597c660ad411ae989cbf38b52) · [File change · 文件变更 2026-10-21](https://github.com/frePPLe/frepple/commit/884aea0c58e3d296289a950e9ecfc655d98c6c44) · [Project reference · 项目参考](https://frepple.com/docs/current/model-reference/purchase-orders.html)

## Review path · 核对路径

Order identity　订单定位 → Ordering and receipt　发出与接收 → Stock effect　库存影响

### Order identity　订单定位

Stock urgency and supplier are separate columns.　库存紧急度与供应商分别成列。

[purchasing.py · L795–836](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/freppledb/input/views/purchasing.py#L795-L836)　`reference` `computed_color` `item` `location` `supplier`

### Ordering and receipt　发出与接收

Ordering and receipt dates have different column labels.　计划发出与接收是两列日期。

[purchasing.py · L837–858](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/freppledb/input/views/purchasing.py#L837-L858)　`startdate` `enddate` `quantity` `status`

### Stock effect　库存影响

Completed means executed before the stock increase. Closed includes delivery and stock increase.　completed 表示已执行且尚未增加库存，closed 表示已交付且库存已增加。

[purchase-orders.rst · L29–44](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/doc/model-reference/purchase-orders.rst#L29-L44)　`proposed` `approved` `confirmed` `completed` `closed`

**Verify in source · 源码复核**　Find the distinction between completed and closed in the model.　从模型定义解释 completed 与 closed 对库存的不同含义。

**Scope · 边界**　The model describes semantics. No supplier lead times are available.　模型描述状态语义，此处没有供应商实际交期。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。

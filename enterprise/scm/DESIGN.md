# SCM / Purchase order status · 采购计划与入库

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

> When does completion imply a stock increase? · 采购执行完成时，库存是否已经增加？

**Role · 岗位**　Buyer · 采购员　　**Design language · 设计语言**　Status timeline · 状态时间线

## Layout · 版面

Keep order identity and shipment dates visible as the buyer switches milestones. · 切换采购进度节点时保留订单信息及发出和接收日期。

**Same action · 同一步操作**　Select completed · 选择已执行

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Purchase order status · 采购计划与入库 · DESIGN.md](design-en.png)](design-en.png) | [![Purchase order status · 采购计划与入库 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Distinguish execution from stock receipt on the timeline. · 在时间线上区分已执行与库存已增加。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#scm` · Purchase order status · 采购计划与入库

## Reference project · 参考项目

[frePPLe · 23f2924b](https://github.com/frePPLe/frepple/tree/23f2924b4978361597c660ad411ae989cbf38b52) · [File change · 文件变更 2026-10-21](https://github.com/frePPLe/frepple/commit/884aea0c58e3d296289a950e9ecfc655d98c6c44) · [Reference · 项目参考](https://frepple.com/docs/current/model-reference/purchase-orders.html)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

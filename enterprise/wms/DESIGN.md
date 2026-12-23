# WMS / OpenBoxes · Outbound picking · 出库拣货分配

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)

> What must a picker check before changing a lot or refreshing the pick list?　拣货员换批次或刷新拣货单前应核对什么？

[openboxes/openboxes · dcec6a79](https://github.com/openboxes/openboxes/tree/dcec6a798b754bd73d0311040bb408cc74aa2e08) · [File change · 文件变更 2026-02-02](https://github.com/openboxes/openboxes/commit/df6a007b722e505ecc19fffe43dea522d00433ba) · [Project reference · 项目参考](https://help.openboxes.com/article/74-outbound-shipment-page-by-page-pick)

**Reading order · 阅读顺序**　Use the pick list for demand and the edit dialog for available stock. Align lot, expiry and bin across both surfaces.　拣货清单看需求，分配窗口看可用库存。两个视图的批次、效期和库位应按同一顺序排列。

## Page structure · 页面结构

### Pick list　拣货清单

The list pairs demand with picked quantity. Bin display depends on location support.　清单并列需求量和已拣量，库位列随库位支持配置变化。

[PickPage.jsx · L68–159](https://github.com/openboxes/openboxes/blob/dcec6a798b754bd73d0311040bb408cc74aa2e08/src/js/components/stock-movement-wizard/outbound/PickPage.jsx#L68-L159)　`productCode` `lotNumber` `expirationDate` `binLocation` `quantityRequired` `quantityPicked`

### Edit allocation　修改分配

The dialog distinguishes on-hand, available and picked stock. Editing depends on available or previously picked quantity.　窗口区分在手、可用、已拣数量，能否填写与可用量及已有拣货量有关。

[EditPickModal.jsx · L64–134](https://github.com/openboxes/openboxes/blob/dcec6a798b754bd73d0311040bb408cc74aa2e08/src/js/components/stock-movement-wizard/modals/EditPickModal.jsx#L64-L134)　`lotNumber` `expirationDate` `binLocation` `quantityOnHand` `quantityAvailable` `quantityPicked`

### Refresh picks　重新分配

The refresh confirmation covers automatic picking across all items.　刷新确认涉及所有物料的重新自动拣货。

[PickPage.jsx · L724–741](https://github.com/openboxes/openboxes/blob/dcec6a798b754bd73d0311040bb408cc74aa2e08/src/js/components/stock-movement-wizard/outbound/PickPage.jsx#L724-L741)　`refresh`

**Scope · 边界**　No stock records, scanner integration or inventory updates are included.　这里没有接入真实库存、扫描设备或库存写入接口。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![OpenBoxes · Outbound picking · 出库拣货分配 · DESIGN.md](design.png)

![OpenBoxes · Outbound picking · 出库拣货分配 · DESIGN.md + UX.md](design-ux.png)

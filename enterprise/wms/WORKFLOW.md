# WMS / Outbound picking · 出库拣货分配

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)

> Which lot has enough stock to fill the requested quantity? · 哪个批次有足够的可用库存满足拣货数量？

**Role · 岗位**　Picker · 拣货员　　**Design language · 设计语言**　Allocation sheet · 批次分配表

**Same action · 同一步操作**　Edit lot allocation · 修改批次分配

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Outbound picking · 出库拣货分配 · DESIGN.md](design-en.png)](design-en.png) | [![Outbound picking · 出库拣货分配 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Keep lot and expiry aligned with the quantity editor. · 在改数量时保持批次和效期对齐。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#wms` · Outbound picking · 出库拣货分配

**Try it · 试一试**　Switch to B-08. Four exceeds the available three. Enter three, save and undo without losing the lot. · 切到 B-08。原数量 4 超过可用量 3。改成 3 保存，撤销后保留批次。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[OpenBoxes · dcec6a79](https://github.com/openboxes/openboxes/tree/dcec6a798b754bd73d0311040bb408cc74aa2e08) · [File change · 文件变更 2026-02-02](https://github.com/openboxes/openboxes/commit/df6a007b722e505ecc19fffe43dea522d00433ba) · [Reference · 项目参考](https://help.openboxes.com/article/74-outbound-shipment-page-by-page-pick)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Pick list · 拣货清单 · L68–159](https://github.com/openboxes/openboxes/blob/dcec6a798b754bd73d0311040bb408cc74aa2e08/src/js/components/stock-movement-wizard/outbound/PickPage.jsx#L68-L159)　The list pairs demand with picked quantity. Bin display depends on location support. · 清单并列需求量和已拣量，库位列随库位支持配置变化。
- [Edit allocation · 修改分配 · L64–134](https://github.com/openboxes/openboxes/blob/dcec6a798b754bd73d0311040bb408cc74aa2e08/src/js/components/stock-movement-wizard/modals/EditPickModal.jsx#L64-L134)　The dialog distinguishes on-hand, available and picked stock. Editing depends on available or previously picked quantity. · 窗口区分在手、可用、已拣数量，能否填写与可用量及已有拣货量有关。
- [Refresh picks · 重新分配 · L724–741](https://github.com/openboxes/openboxes/blob/dcec6a798b754bd73d0311040bb408cc74aa2e08/src/js/components/stock-movement-wizard/outbound/PickPage.jsx#L724-L741)　The refresh confirmation covers automatic picking across all items. · 刷新确认涉及所有物料的重新自动拣货。

No stock records, scanner integration or inventory updates are included. · 这里没有接入真实库存、扫描设备或库存写入接口。

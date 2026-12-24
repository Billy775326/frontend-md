# WMS / Outbound picking · 出库拣货分配

[Index · 索引](../README.md#field) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)

> Which lot has enough stock to fill the requested quantity? · 哪个批次有足够的可用库存满足拣货数量？

**Role · 岗位**　Picker · 拣货员　　**Design language · 设计语言**　Allocation sheet · 批次分配表

## Layout · 版面

Compare lots, expiry and available units in the stock table, then edit the allocation below. · 在库存表比较批次、效期和可用数量，再在下方调整分配。

**Same action · 同一步操作**　Edit lot allocation · 修改批次分配

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Outbound picking · 出库拣货分配 · DESIGN.md](design-en.png)](design-en.png) | [![Outbound picking · 出库拣货分配 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Keep lot and expiry aligned with the quantity editor. · 在改数量时保持批次和效期对齐。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#wms` · Outbound picking · 出库拣货分配

## Reference project · 参考项目

[OpenBoxes · dcec6a79](https://github.com/openboxes/openboxes/tree/dcec6a798b754bd73d0311040bb408cc74aa2e08) · [File change · 文件变更 2026-02-02](https://github.com/openboxes/openboxes/commit/df6a007b722e505ecc19fffe43dea522d00433ba) · [Reference · 项目参考](https://help.openboxes.com/article/74-outbound-shipment-page-by-page-pick)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

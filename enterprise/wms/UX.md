# WMS / Outbound picking · 出库拣货分配

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)

> Which lot has enough stock to fill the requested quantity? · 哪个批次有足够的可用库存满足拣货数量？

**Role · 岗位**　Picker · 拣货员　　**Design language · 设计语言**　Allocation sheet · 批次分配表

**DESIGN.md + UX.md**　Keep lot and expiry aligned with the quantity editor. · 在改数量时保持批次和效期对齐。

**Same action · 同一步操作**　Edit lot allocation · 修改批次分配

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Outbound picking · 出库拣货分配 · DESIGN.md](design-en.png)](design-en.png) | [![Outbound picking · 出库拣货分配 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#wms` · Outbound picking · 出库拣货分配

**Try it · 试一试**　Switch to B-08. Four exceeds the available three. Enter three, save and undo without losing the lot. · 切到 B-08。原数量 4 超过可用量 3。改成 3 保存，撤销后保留批次。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../patterns/forms/draft.md)　Keep lot, expiry and available count together in the quantity editor. After a lot change, preserve the entered amount for correction instead of silently clipping it.

批次、效期与可用量在数量框旁对齐，换批后超量保留原值让人修正。

## Adaptation notes · 接入其他项目时的建议

**Pick list · 拣货清单**　Keep lot and expiry beside product code even when the bin column disappears. · 隐藏库位后仍让批次、效期与产品编码一起换行，避免跨行误读。

**Edit allocation · 修改分配**　Keep the selected lot visible while editing quantity and explain disabled rows in place. · 改数量时固定显示批次与效期，在禁用行直接说明数量限制。

**Refresh picks · 重新分配**　Name the full scope on the confirmation button and return to the edited lot on cancellation. · 确认动作写清全部物料，取消后回到刚核对的批次，避免把刷新误当成单行操作。

## Reference project · 参考项目

[OpenBoxes · dcec6a79](https://github.com/openboxes/openboxes/tree/dcec6a798b754bd73d0311040bb408cc74aa2e08) · [File change · 文件变更 2026-02-02](https://github.com/openboxes/openboxes/commit/df6a007b722e505ecc19fffe43dea522d00433ba) · [Reference · 项目参考](https://help.openboxes.com/article/74-outbound-shipment-page-by-page-pick)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

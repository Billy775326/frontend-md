# WMS / Barcode picking · 扫码拣货

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scan)

> Can a scan append an unplanned item? · 扫描能否增加计划外的物料？

**Role · 岗位**　Picker · 拣货员　　**Design language · 设计语言**　Scan station · 扫码工作台

**DESIGN.md + UX.md**　State whether scanning may add a row and where quantity goes. · 说明扫描能否新增行以及数量去向。

**Same action · 同一步操作**　Enable manual picking · 开启手动拣货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Barcode picking · 扫码拣货 · DESIGN.md](design-en.png)](design-en.png) | [![Barcode picking · 扫码拣货 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#scan` · Barcode picking · 扫码拣货

**Try it · 试一试**　Type BX-70. Compare manual and planned modes before processing the scan. Undo the new line. · 输入 BX-70，对比手动与计划模式，处理后撤销新增行。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../patterns/forms/draft.md)　Put the scan mode beside the barcode field and return focus there after processing. An unplanned code must state whether it creates a line before counting units.

扫码框旁标明模式，计划外条码先说明是否新增，处理后回扫码框。

## Adaptation notes · 接入其他项目时的建议

**Stock · 可用库存**　Explain why availability is missing. · 说明库存入口缺失原因。

**Scan · 扫码**　Preview the row policy before scanning. · 扫码前展示新增行规则。

**Tracking · 追溯**　Name the required identifiers. · 写清需要的追溯标识。

## Reference project · 参考项目

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-01](https://github.com/frappe/erpnext/commit/464970979b49303584be991e1939fd49aa38c3d0) · [Reference · 项目参考](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

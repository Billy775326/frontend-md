# WMS / Barcode picking · 扫码拣货

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scan)

> Can a scan append an unplanned item? · 扫描能否增加计划外的物料？

**Role · 岗位**　Picker · 拣货员　　**Design language · 设计语言**　Scan station · 扫码工作台

**Same action · 同一步操作**　Enable manual picking · 开启手动拣货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Barcode picking · 扫码拣货 · DESIGN.md](design-en.png)](design-en.png) | [![Barcode picking · 扫码拣货 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　State whether scanning may add a row and where quantity goes. · 说明扫描能否新增行以及数量去向。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#scan` · Barcode picking · 扫码拣货

**Try it · 试一试**　Type BX-70. Compare manual and planned modes before processing the scan. Undo the new line. · 输入 BX-70，对比手动与计划模式，处理后撤销新增行。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-01](https://github.com/frappe/erpnext/commit/464970979b49303584be991e1939fd49aa38c3d0) · [Reference · 项目参考](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Stock · 可用库存 · L127–138](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/pick_list/pick_list.js#L127-L138)　Availability opens only for eligible lists with locations. · 有库位行且状态合适时显示库存入口。
- [Scan · 扫码 · L293–306](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/pick_list/pick_list.js#L293-L306)　Scan options control row insertion and quantity prompting. · 扫描参数控制新增行和数量提示。
- [Tracking · 追溯 · L438–459](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/pick_list/pick_list.js#L438-L459)　Serial and batch tracking change the selector. · 批次和序列号配置改变选择器。

No scanner or inventory is connected. · 未连接扫码设备或库存。

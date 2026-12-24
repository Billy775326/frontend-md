# ERP / Purchase invoice sources · 采购发票取数

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp)

> Which source supplies the invoice lines? · 应付会计如何确定取数来源和日期口径？

**Role · 岗位**　Payables clerk · 应付会计　　**Design language · 设计语言**　Document picker · 单据取数表单

**Same action · 同一步操作**　Choose receipt as the source · 切换到采购收货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Purchase invoice sources · 采购发票取数 · DESIGN.md](design-en.png)](design-en.png) | [![Purchase invoice sources · 采购发票取数 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Show the applicable date and exclude returns beside the picker. · 在取数时标明日期口径及退货限制。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#erp` · Purchase invoice sources · 采购发票取数

**Try it · 试一试**　Choose a receipt date, switch back to orders and verify that each date stays with its source. Add the selected lines and undo. · 选择收货日期再切回订单，核对两种日期各自保留。加入所选行后撤销。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-05](https://github.com/frappe/erpnext/commit/32171d72e3f02ef71dff71ede4e84b249d35a902) · [Reference · 项目参考](https://docs.frappe.io/erpnext/purchase-invoice)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Invoice header · 发票抬头 · L230–650](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/accounts/doctype/purchase_invoice/purchase_invoice.json#L230-L650)　The posting date and supplier bill date are separate fields. · 过账日与供应商发票日期是两个字段。
- [Purchase order · 采购订单 · L169–193](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/accounts/doctype/purchase_invoice/purchase_invoice.js#L169-L193)　The picker filters submitted orders by company and billing progress and excludes closed or held orders. · 订单入口按公司和开票进度过滤已提交订单，排除关闭和暂停状态。
- [Purchase receipt · 采购收货 · L195–218](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/accounts/doctype/purchase_invoice/purchase_invoice.js#L195-L218)　The receipt picker uses posting date and excludes returns and certain terminal states. · 收货入口按过账日期查询，排除退货及部分终态单据。

The picker alone cannot establish three-way matching or posting authority. · 取数条件无法证明系统已完成三单匹配或允许过账。

# ERP / ERPNext · Purchase invoice sources · 采购发票取数

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp)

> Which source supplies the invoice lines?　应付会计如何确定取数来源和日期口径？

[frappe/erpnext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-05](https://github.com/frappe/erpnext/commit/32171d72e3f02ef71dff71ede4e84b249d35a902) · [Project reference · 项目参考](https://docs.frappe.io/erpnext/purchase-invoice)

## Review path · 核对路径

Invoice header　发票抬头 → Purchase order　采购订单 → Purchase receipt　采购收货

### Invoice header　发票抬头

The posting date and supplier bill date are separate fields.　过账日与供应商发票日期是两个字段。

[purchase_invoice.json · L230–650](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/accounts/doctype/purchase_invoice/purchase_invoice.json#L230-L650)　`supplier` `company` `posting_date` `bill_no` `bill_date` `items`

### Purchase order　采购订单

The picker filters submitted orders by company and billing progress and excludes closed or held orders.　订单入口按公司和开票进度过滤已提交订单，排除关闭和暂停状态。

[purchase_invoice.js · L169–193](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/accounts/doctype/purchase_invoice/purchase_invoice.js#L169-L193)　`schedule_date` `per_billed` `supplier` `company`

### Purchase receipt　采购收货

The receipt picker uses posting date and excludes returns and certain terminal states.　收货入口按过账日期查询，排除退货及部分终态单据。

[purchase_invoice.js · L195–218](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/accounts/doctype/purchase_invoice/purchase_invoice.js#L195-L218)　`posting_date` `is_return` `qty` `amount` `billed_amt`

**Verify in source · 源码复核**　Verify the date key for each picker and identify the return exclusion.　核对两个入口的日期键，并指出收货入口的退货排除条件。

**Scope · 边界**　The picker alone cannot establish three-way matching or posting authority.　取数条件无法证明系统已完成三单匹配或允许过账。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。

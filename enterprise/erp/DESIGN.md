# ERP / Purchase invoice sources · 采购发票取数

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp)

> Which source supplies the invoice lines? · 应付会计如何确定取数来源和日期口径？

**Role · 岗位**　Payables clerk · 应付会计　　**Design language · 设计语言**　Document picker · 单据取数表单

## Layout · 版面

Keep the supplier and company above the item table. Compare order and receipt filters before inspecting a line. · 先确定供应商与公司，再在物料表上方选择取数来源。两条路径共用物料列，切换时只强调筛选条件的差异。

**Same action · 同一步操作**　Choose receipt as the source · 切换到采购收货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Purchase invoice sources · 采购发票取数 · DESIGN.md](design-en.png)](design-en.png) | [![Purchase invoice sources · 采购发票取数 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Show the applicable date and exclude returns beside the picker. · 在取数时标明日期口径及退货限制。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#erp` · Purchase invoice sources · 采购发票取数

## Reference project · 参考项目

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-05](https://github.com/frappe/erpnext/commit/32171d72e3f02ef71dff71ede4e84b249d35a902) · [Reference · 项目参考](https://docs.frappe.io/erpnext/purchase-invoice)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

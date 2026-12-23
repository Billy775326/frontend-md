# QMS / ERPNext · Inspection criteria · 质检判定规则

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)

> Which inspection decisions are manual and which are calculated?　哪些检验结果由人工指定，哪些自动判定？

[frappe/erpnext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-15](https://github.com/frappe/erpnext/commit/a0630a896a3804c585bba488d9c027c72cae0b40) · [Project reference · 项目参考](https://docs.frappe.io/erpnext/quality-inspection)

**Reading order · 阅读顺序**　Separate the inspection reference, specification readings and document decision.　分层显示检验来源、每项读数和整单判定，区分人工覆盖的范围。

## Page structure · 页面结构

### Inspection　检验来源

Inspection type, reference and sample size belong to the inspection.　检验类型、来源单据与抽样量属于检验单。

[quality_inspection.json · L69–140](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/quality_inspection/quality_inspection.json#L69-L140)　`inspection_type` `reference_type` `reference_name` `item_code` `sample_size`

### Decision scope　判定层级

Manual checks apply separately to rows and the document. A rejected row affects automatic document status.　行和整单分别检查人工判定开关，拒绝行影响整单自动判定。

[quality_inspection.py · L387–404](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/quality_inspection/quality_inspection.py#L387-L404)　`manual_inspection` `formula_based_criteria` `readings` `Rejected`

### Numeric limits　数值边界

The range check requires a nonblank reading and uses inclusive limits.　区间判断至少需要一个非空读数，包含上下界。

[quality_inspection.py · L447–473](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/quality_inspection/quality_inspection.py#L447-L473)　`has_reading` `min_value` `max_value` `parse_float`

**Scope · 边界**　No thresholds, lots or disposition outcomes are supplied.　未提供质检阈值、批次或处置结论。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![ERPNext · Inspection criteria · 质检判定规则 · DESIGN.md](design.png)

![ERPNext · Inspection criteria · 质检判定规则 · DESIGN.md + UX.md](design-ux.png)

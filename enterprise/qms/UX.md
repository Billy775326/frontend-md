# QMS / ERPNext · Inspection criteria · 质检判定规则

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)

> Which inspection decisions are manual and which are calculated?　哪些检验结果由人工指定，哪些自动判定？

[frappe/erpnext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-15](https://github.com/frappe/erpnext/commit/a0630a896a3804c585bba488d9c027c72cae0b40) · [Project reference · 项目参考](https://docs.frappe.io/erpnext/quality-inspection)

## Interaction proposals · 体验建议

### Inspection　检验来源

Inspection type, reference and sample size belong to the inspection.　检验类型、来源单据与抽样量属于检验单。

[quality_inspection.json · L69–140](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/quality_inspection/quality_inspection.json#L69-L140)　`inspection_type` `reference_type` `reference_name` `item_code` `sample_size`

**Proposal · 建议**　Keep the source beside the item before entering readings.　开始录入时同时展示来源单据与物料，减少跨单误录。

### Decision scope　判定层级

Manual checks apply separately to rows and the document. A rejected row affects automatic document status.　行和整单分别检查人工判定开关，拒绝行影响整单自动判定。

[quality_inspection.py · L387–404](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/quality_inspection/quality_inspection.py#L387-L404)　`manual_inspection` `formula_based_criteria` `readings` `Rejected`

**Proposal · 建议**　Label the scope of each override and link the summary to the rejected rows.　分别标出行级和整单人工覆盖，汇总可定位到拒绝行。

### Numeric limits　数值边界

The range check requires a nonblank reading and uses inclusive limits.　区间判断至少需要一个非空读数，包含上下界。

[quality_inspection.py · L447–473](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/stock/doctype/quality_inspection/quality_inspection.py#L447-L473)　`has_reading` `min_value` `max_value` `parse_float`

**Proposal · 建议**　Distinguish missing readings from values outside the interval.　分别提示缺读数与超出范围，保留原输入。

**Verify in source · 源码复核**　Locate both manual switches and explain the all-blank case.　定位两层人工判断与全空读数的判定分支。

**Scope · 边界**　No thresholds, lots or disposition outcomes are supplied.　未提供质检阈值、批次或处置结论。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![ERPNext · Inspection criteria · 质检判定规则 · DESIGN.md](design.png)

![ERPNext · Inspection criteria · 质检判定规则 · DESIGN.md + UX.md](design-ux.png)

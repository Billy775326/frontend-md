# QMS / ERPNext · Quality action · 纠正与预防措施

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-quality)

> Where is a corrective action linked to its review?　纠正措施怎样关联评审？

[frappe/erpnext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-10-05](https://github.com/frappe/erpnext/commit/09d5b6e50682b04c96ea98f1a2d2795b4b67d7e9) · [Project reference · 项目参考](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3)

## Interaction proposals · 体验建议

### Context　目标与程序

The action references a goal and procedure.　措施包含质量目标与程序引用。

[quality_action.json · L25–47](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/quality_management/doctype/quality_action/quality_action.json#L25-L47)　`goal` `date` `procedure`

**Proposal · 建议**　Show the linked procedure beside the goal.　将关联程序放在目标旁便于核对。

### Action　措施类型

Status is read-only and the action type is required.　状态只读，纠正或预防类型必填。

[quality_action.json · L49–66](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/quality_management/doctype/quality_action/quality_action.json#L49-L66)　`status` `read_only` `corrective_preventive`

**Proposal · 建议**　Distinguish the required choice from computed status.　把必选类型与只读状态分组。

### Resolution　处理与评审

Resolution rows, review and feedback have separate fields.　解决记录表与评审、反馈分别关联。

[quality_action.json · L77–94](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/quality_management/doctype/quality_action/quality_action.json#L77-L94)　`resolutions` `review` `feedback`

**Proposal · 建议**　Link each reference without losing unsaved edits.　打开评审时保留未保存的解决记录。

**Verify in source · 源码复核**　Identify the required type and read-only status.　找出必填类型和只读状态的定义。

**Scope · 边界**　The schema alone does not explain closure automation.　字段定义无法解释自动关闭规则。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![ERPNext · Quality action · 纠正与预防措施 · DESIGN.md](design.png)

![ERPNext · Quality action · 纠正与预防措施 · DESIGN.md + UX.md](design-ux.png)

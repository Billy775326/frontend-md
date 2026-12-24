# QMS / Quality action · 纠正与预防措施

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-quality)

> Does saving prevention measures close the review? · 保存预防措施是否会关闭评审？

**Role · 岗位**　Quality engineer · 质量工程师　　**Design language · 设计语言**　Revision form · 修订表单

**Same action · 同一步操作**　Select prevention · 选择预防措施

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Quality action · 纠正与预防措施 · DESIGN.md](design-en.png)](design-en.png) | [![Quality action · 纠正与预防措施 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Separate the action type from the read-only status. · 分开措施类型与只读状态。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#quality` · Quality action · 纠正与预防措施

**Try it · 试一试**　Write a prevention plan and save it. Verify that the linked review stays open. · 填写预防计划并保存，确认关联评审仍在处理中。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-10-05](https://github.com/frappe/erpnext/commit/09d5b6e50682b04c96ea98f1a2d2795b4b67d7e9) · [Reference · 项目参考](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Context · 目标与程序 · L25–47](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/quality_management/doctype/quality_action/quality_action.json#L25-L47)　The action references a goal and procedure. · 措施包含质量目标与程序引用。
- [Action · 措施类型 · L49–66](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/quality_management/doctype/quality_action/quality_action.json#L49-L66)　Status is read-only and the action type is required. · 状态只读，纠正或预防类型必填。
- [Resolution · 处理与评审 · L77–94](https://github.com/frappe/erpnext/blob/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3/erpnext/quality_management/doctype/quality_action/quality_action.json#L77-L94)　Resolution rows, review and feedback have separate fields. · 解决记录表与评审、反馈分别关联。

The schema alone does not explain closure automation. · 字段定义无法解释自动关闭规则。

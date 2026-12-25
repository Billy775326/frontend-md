# QMS / Quality action · 纠正与预防措施

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-quality)

> Does saving prevention measures close the review? · 保存预防措施是否会关闭评审？

**Role · 岗位**　Quality engineer · 质量工程师　　**Design language · 设计语言**　Revision form · 修订表单

**DESIGN.md + UX.md**　Separate the action type from the read-only status. · 分开措施类型与只读状态。

**Same action · 同一步操作**　Select prevention · 选择预防措施

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Quality action · 纠正与预防措施 · DESIGN.md](design-en.png)](design-en.png) | [![Quality action · 纠正与预防措施 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#quality` · Quality action · 纠正与预防措施

**Try it · 试一试**　Write a prevention plan and save it. Verify that the linked review stays open. · 填写预防计划并保存，确认关联评审仍在处理中。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../patterns/forms/draft.md)　Separate corrective and preventive inputs from the linked review status. Saving a preventive plan leaves closure to the review process.

纠正与预防分别录入，保存计划不代替评审关闭。

## Adaptation notes · 接入其他项目时的建议

**Context · 目标与程序**　Show the linked procedure beside the goal. · 将关联程序放在目标旁便于核对。

**Action · 措施类型**　Distinguish the required choice from computed status. · 把必选类型与只读状态分组。

**Resolution · 处理与评审**　Link each reference without losing unsaved edits. · 打开评审时保留未保存的解决记录。

## Reference project · 参考项目

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-10-05](https://github.com/frappe/erpnext/commit/09d5b6e50682b04c96ea98f1a2d2795b4b67d7e9) · [Reference · 项目参考](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

# HRM / Time off review · 休假审批卡片

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-leave)

> Which action does the reviewer see at each approval stage? · 不同审批阶段会显示哪个审批动作？

**Role · 岗位**　Supervisor · 主管　　**Design language · 设计语言**　Review card · 审批卡片

**DESIGN.md + UX.md**　Pair the review stage with its permitted decision. · 把审核阶段与可用决策放在一起。

**Same action · 同一步操作**　Switch to validation · 切换到核准阶段

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Time off review · 休假审批卡片 · DESIGN.md](design-en.png)](design-en.png) | [![Time off review · 休假审批卡片 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#leave` · Time off review · 休假审批卡片

**Try it · 试一试**　Compare validation with refusal on AL-807. Open the attachment and check that the selected decision survives. · 对照 AL-807 的核准和拒绝。展开附件后应保留选择。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../patterns/forms/review.md)　Keep the current approval stage on the leave card when opening an attachment. Recheck reviewer eligibility if the stage advances while reading.

展开附件保留审批阶段，期间流程推进须重核资格。

## Adaptation notes · 接入其他项目时的建议

**Duration · 时段**　Keep morning and afternoon explicit on short requests. · 短假保留上下午标识。

**Evidence · 附件**　Return to the same card after preview. · 预览后回到原卡片，保留审核位置。

**Review · 审批阶段**　State the current review stage beside the action. · 在动作旁写清当前是批准还是核准。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-24](https://github.com/odoo/odoo/commit/ee41652d91732b5b7a7a9cfd4c9a80e3b45c92bb) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

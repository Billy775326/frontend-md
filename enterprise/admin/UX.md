# ADMIN / Role mappings · 直接与继承角色

[Index · 索引](../README.md#administration) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

> Can the administrator remove an inherited role from this table? · 管理员能在当前表格中直接移除继承角色吗？

**Role · 岗位**　Access administrator · 权限管理员　　**Design language · 设计语言**　Role matrix · 角色矩阵

**DESIGN.md + UX.md**　Explain non-selectable rows and the scope of removal. · 解释继承行禁选与撤权范围。

**Same action · 同一步操作**　Reveal inherited roles · 显示继承角色

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Role mappings · 直接与继承角色 · DESIGN.md](design-en.png)](design-en.png) | [![Role mappings · 直接与继承角色 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#admin` · Role mappings · 直接与继承角色

**Try it · 试一试**　Remove the direct grant. The inherited role remains disabled and visible. Undo to restore both rows. · 移除直接授权，继承行仍可见且不可选。撤销后应恢复两行。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../patterns/forms/review.md)　Keep revoke on the direct grant row and show the inherited route beneath it. To remove inherited access, review the parent assignment and affected members separately.

直接授权可在行内撤回。继承权限须回到来源核对受影响成员。

## Adaptation notes · 接入其他项目时的建议

**Role origins · 角色来源**　Show an origin label for each instance, even for matching names. · 同名角色逐行标出来源，避免去重后丢失继承关系。

**Selection rules · 选择限制**　Explain the disabled selection and warn that removing a direct assignment can leave effective access. · 在禁用选择处解释继承关系，移除直接授权前提醒可能仍有有效权限。

**Assignment scope · 授权范围**　Keep the assignment scope in the picker title during search. · 搜索过程中在标题保留授权范围，避免选错同名角色。

## Reference project · 参考项目

[Keycloak · 7557281e](https://github.com/keycloak/keycloak/tree/7557281e499c75097a37051a31d3b201ce0b3d7d) · [File change · 文件变更 2026-09-15](https://github.com/keycloak/keycloak/commit/f9e4f7587dde73476999a541d780f1f172d1b9b8) · [Reference · 项目参考](https://www.keycloak.org/docs/latest/server_admin/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

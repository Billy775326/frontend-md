# ADMIN / Role mappings · 直接与继承角色

[Index · 索引](../README.md#administration) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

> Can the administrator remove an inherited role from this table? · 管理员能在当前表格中直接移除继承角色吗？

**Role · 岗位**　Access administrator · 权限管理员　　**Design language · 设计语言**　Role matrix · 角色矩阵

**Same action · 同一步操作**　Reveal inherited roles · 显示继承角色

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Role mappings · 直接与继承角色 · DESIGN.md](design-en.png)](design-en.png) | [![Role mappings · 直接与继承角色 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Explain non-selectable rows and the scope of removal. · 解释继承行禁选与撤权范围。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#admin` · Role mappings · 直接与继承角色

**Try it · 试一试**　Remove the direct grant. The inherited role remains disabled and visible. Undo to restore both rows. · 移除直接授权，继承行仍可见且不可选。撤销后应恢复两行。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Keycloak · 7557281e](https://github.com/keycloak/keycloak/tree/7557281e499c75097a37051a31d3b201ce0b3d7d) · [File change · 文件变更 2026-09-15](https://github.com/keycloak/keycloak/commit/f9e4f7587dde73476999a541d780f1f172d1b9b8) · [Reference · 项目参考](https://www.keycloak.org/docs/latest/server_admin/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Role origins · 角色来源 · L43–109](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx#L43-L109)　The mapping can expose direct and inherited instances separately. · 映射逻辑能分别显示直接和继承的角色实例。
- [Selection rules · 选择限制 · L235–282](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx#L235-L282)　Inherited rows cannot be selected. Assignment actions depend on manager status. · 继承行不可选，授权操作受管理身份条件约束。
- [Assignment scope · 授权范围 · L95–118](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/AddRoleMappingModal.tsx#L95-L118)　The picker checks realm-role visibility separately. · 选择器单独检查领域角色的可见条件。

The client view cannot certify effective permissions or revocation. · 客户端视图无法证明实际生效权限或撤权结果。

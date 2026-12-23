# ADMIN / Keycloak · Role mappings · 直接与继承角色

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

> Can the administrator remove an inherited role from this table?　管理员能在当前表格中直接移除继承角色吗？

[keycloak/keycloak · 7557281e](https://github.com/keycloak/keycloak/tree/7557281e499c75097a37051a31d3b201ce0b3d7d) · [File change · 文件变更 2026-09-15](https://github.com/keycloak/keycloak/commit/f9e4f7587dde73476999a541d780f1f172d1b9b8) · [Project reference · 项目参考](https://www.keycloak.org/docs/latest/server_admin/)

**Reading order · 阅读顺序**　Read the role source and selection state together. Separate client and realm assignment contexts.　把角色来源与可选状态放在一起核对，区分客户端和领域的授权范围。

## Page structure · 页面结构

### Role origins　角色来源

The mapping can expose direct and inherited instances separately.　映射逻辑能分别显示直接和继承的角色实例。

[RoleMapping.tsx · L43–109](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx#L43-L109)　`assignedRoles` `effectiveRoles` `isInherited` `effectiveCount`

### Selection rules　选择限制

Inherited rows cannot be selected. Assignment actions depend on manager status.　继承行不可选，授权操作受管理身份条件约束。

[RoleMapping.tsx · L235–282](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx#L235-L282)　`isRowDisabled` `isInherited` `hideInheritedRoles` `isManager` `unAssignRole`

### Assignment scope　授权范围

The picker checks realm-role visibility separately.　选择器单独检查领域角色的可见条件。

[AddRoleMappingModal.tsx · L95–118](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/AddRoleMappingModal.tsx#L95-L118)　`canViewRealmRoles`

**Scope · 边界**　The client view cannot certify effective permissions or revocation.　客户端视图无法证明实际生效权限或撤权结果。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Keycloak · Role mappings · 直接与继承角色 · DESIGN.md](design.png)

![Keycloak · Role mappings · 直接与继承角色 · DESIGN.md + UX.md](design-ux.png)

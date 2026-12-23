# ADMIN / Keycloak · Role mappings · 直接与继承角色

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

> Can the administrator remove an inherited role from this table?　管理员能在当前表格中直接移除继承角色吗？

[keycloak/keycloak · 7557281e](https://github.com/keycloak/keycloak/tree/7557281e499c75097a37051a31d3b201ce0b3d7d) · [File change · 文件变更 2026-09-15](https://github.com/keycloak/keycloak/commit/f9e4f7587dde73476999a541d780f1f172d1b9b8) · [Project reference · 项目参考](https://www.keycloak.org/docs/latest/server_admin/)

## Review path · 核对路径

Role origins　角色来源 → Selection rules　选择限制 → Assignment scope　授权范围

### Role origins　角色来源

The mapping can expose direct and inherited instances separately.　映射逻辑能分别显示直接和继承的角色实例。

[RoleMapping.tsx · L43–109](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx#L43-L109)　`assignedRoles` `effectiveRoles` `isInherited` `effectiveCount`

### Selection rules　选择限制

Inherited rows cannot be selected. Assignment actions depend on manager status.　继承行不可选，授权操作受管理身份条件约束。

[RoleMapping.tsx · L235–282](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx#L235-L282)　`isRowDisabled` `isInherited` `hideInheritedRoles` `isManager` `unAssignRole`

### Assignment scope　授权范围

The picker checks realm-role visibility separately.　选择器单独检查领域角色的可见条件。

[AddRoleMappingModal.tsx · L95–118](https://github.com/keycloak/keycloak/blob/7557281e499c75097a37051a31d3b201ce0b3d7d/js/apps/admin-ui/src/components/role-mapping/AddRoleMappingModal.tsx#L95-L118)　`canViewRealmRoles`

**Verify in source · 源码复核**　Find the inherited-row guard and the distinct manager condition.　分别找出继承行禁选条件和管理动作显示条件。

**Scope · 边界**　The client view cannot certify effective permissions or revocation.　客户端视图无法证明实际生效权限或撤权结果。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。

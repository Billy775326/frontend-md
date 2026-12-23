# ADMIN · Scoped access · 管理员授权与审计

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

## Evidence · 业务依据

[Microsoft Entra · Role assignment scope](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices)

Role guidance emphasizes permission, scope and time. The fixture simulates one direct grant for a single session without inheritance or real identity integration.

## State and handoff · 流程与交接

AC-62 → scope validation → review → grant → simulate → revoke. The same admin cannot delegate West. No user account, token or server policy changes.

**Try offline · 离线试走**　Open [the examples](../index.html#admin) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#admin`，先按路径操作，切换版本可保留当前步骤。

West → Preview grant → East → Preview grant → Cancel → Preview grant → Grant reader → Read East → Adjust East → Read West → Review revocation → Revoke reader → Read East

**Acceptance · 验收**　West is blocked. After granting, only East read works. After revocation it fails too. The blocked, granted and revoked events remain until reset.

## Deployment considerations · 真实接入边界

接入时在服务端逐次校验管理员权限、租户、目标账号、组织范围与授权有效期。合并继承权限后返回实际结果，写入审计记录并核对撤销是否传播。离线界面不提供安全保证。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.

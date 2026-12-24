# ADMIN / Role mappings · 直接与继承角色

[Index · 索引](../README.md#administration) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

> Can the administrator remove an inherited role from this table? · 管理员能在当前表格中直接移除继承角色吗？

**Role · 岗位**　Access administrator · 权限管理员　　**Design language · 设计语言**　Role matrix · 角色矩阵

## Layout · 版面

Keep the member and realm above the role matrix. Select direct grants in the first column. · 成员和领域放在角色矩阵上方，直接分配的角色可在首列勾选。

**Same action · 同一步操作**　Reveal inherited roles · 显示继承角色

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Role mappings · 直接与继承角色 · DESIGN.md](design-en.png)](design-en.png) | [![Role mappings · 直接与继承角色 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Explain non-selectable rows and the scope of removal. · 解释继承行禁选与撤权范围。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#admin` · Role mappings · 直接与继承角色

## Reference project · 参考项目

[Keycloak · 7557281e](https://github.com/keycloak/keycloak/tree/7557281e499c75097a37051a31d3b201ce0b3d7d) · [File change · 文件变更 2026-09-15](https://github.com/keycloak/keycloak/commit/f9e4f7587dde73476999a541d780f1f172d1b9b8) · [Reference · 项目参考](https://www.keycloak.org/docs/latest/server_admin/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

# ADMIN / Organization members · 组织成员角色

[Index · 索引](../README.md#administration) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-org)

> How can an administrator recognize a synchronized role? · 怎样判断角色是否受身份源管理？

**Role · 岗位**　Organization admin · 组织管理员　　**Design language · 设计语言**　Editable grid · 可编辑表格

**Same action · 同一步操作**　Inspect identity sync · 查看身份源同步

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Organization members · 组织成员角色 · DESIGN.md](design-en.png)](design-en.png) | [![Organization members · 组织成员角色 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Keep the lock reason visible without hovering. · 直接展示锁定原因，无需悬停。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#org` · Organization members · 组织成员角色

**Try it · 试一试**　Check why the role is locked. Start removing Billy and cancel. Switching sync off restores role editing. · 查看锁定原因，打开移除确认后取消。关闭同步后可改角色。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Grafana · 58acf8a9](https://github.com/grafana/grafana/tree/58acf8a9174c51f1011e78e40b6adb6c6314f55f) · [File change · 文件变更 2026-12-10](https://github.com/grafana/grafana/commit/669bc408a23c419ff8bd6464743969004777dd77) · [Reference · 项目参考](https://github.com/grafana/grafana/tree/58acf8a9174c51f1011e78e40b6adb6c6314f55f)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Role picker · 角色选择 · L142–182](https://github.com/grafana/grafana/blob/58acf8a9174c51f1011e78e40b6adb6c6314f55f/public/app/features/admin/Users/OrgUsersTable.tsx#L142-L182)　The role cell supports different pickers and a disabled state. · 角色单元格按条件显示选择器及禁用状态。
- [Synchronization · 身份同步 · L186–213](https://github.com/grafana/grafana/blob/58acf8a9174c51f1011e78e40b6adb6c6314f55f/public/app/features/admin/Users/OrgUsersTable.tsx#L186-L213)　The help tooltip describes synchronized permissions. · 提示说明身份源同步限制。
- [Removal · 移除 · L244–282](https://github.com/grafana/grafana/blob/58acf8a9174c51f1011e78e40b6adb6c6314f55f/public/app/features/admin/Users/OrgUsersTable.tsx#L244-L282)　Removal has a distinct permission check and confirmation. · 移除动作单独检查权限并要求确认。

This view cannot change identity provider settings. · 无法更改身份源设置。

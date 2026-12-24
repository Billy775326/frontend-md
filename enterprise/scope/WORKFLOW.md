# ADMIN / Department access · 角色部门数据范围

[Index · 索引](../README.md#administration) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scope)

> What happens to selected departments outside custom scope? · 切出自定义范围后，部门选择如何提交？

**Role · 岗位**　Access administrator · 权限管理员　　**Design language · 设计语言**　Scope tree · 范围树

**Same action · 同一步操作**　Select custom departments · 选择自定义部门

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Department access · 角色部门数据范围 · DESIGN.md](design-en.png)](design-en.png) | [![Department access · 角色部门数据范围 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Separate expansion from selection and explain the submitted scope. · 区分展开与选择，说明实际提交范围。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#scope` · Department access · 角色部门数据范围

**Try it · 试一试**　Collapse and expand the tree. East stays selected. Clear both departments to check the empty-selection guard. · 收起再展开，East 应保持选中。清空勾选后核对保存限制。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[芋道 Yudao · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/b4fe03de77de1383a86a965aeb2d7f37f81ae1e6) · [Reference · 项目参考](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Role · 角色定位 · L135–150](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/system/role/modules/data-permission-form.vue#L135-L150)　The form shows role name, code and scope. · 表单同时显示角色名称、标识与权限范围。
- [Departments · 部门树 · L151–174](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/system/role/modules/data-permission-form.vue#L151-L174)　Custom scope reveals separate select-all and expand controls. · 自定义范围展示独立的全选和展开开关。
- [Submit · 提交范围 · L55–81](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/system/role/modules/data-permission-form.vue#L55-L81)　Only custom scope collects checked IDs. Other scopes send an empty list. · 仅自定义范围读取勾选标识，其他范围提交空列表。

Runtime data access remains a server decision. · 实际数据访问由服务端判定。

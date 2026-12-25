# ADMIN / Department access · 角色部门数据范围

[Index · 索引](../README.md#administration) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scope)

> What happens to selected departments outside custom scope? · 切出自定义范围后，部门选择如何提交？

**Role · 岗位**　Access administrator · 权限管理员　　**Design language · 设计语言**　Scope tree · 范围树

**DESIGN.md + UX.md**　Separate expansion from selection and explain the submitted scope. · 区分展开与选择，说明实际提交范围。

**Same action · 同一步操作**　Select custom departments · 选择自定义部门

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Department access · 角色部门数据范围 · DESIGN.md](design-en.png)](design-en.png) | [![Department access · 角色部门数据范围 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#scope` · Department access · 角色部门数据范围

**Try it · 试一试**　Collapse and expand the tree. East stays selected. Clear both departments to check the empty-selection guard. · 收起再展开，East 应保持选中。清空勾选后核对保存限制。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../patterns/navigation/breadcrumb.md)　Give the tree disclosure and department checkbox separate names. A collapsed branch keeps its selection in the submitted scope summary.

展开与勾选各自命名，折叠分支仍计入提交范围。

## Adaptation notes · 接入其他项目时的建议

**Role · 角色定位**　Keep the role code visible while editing a long tree. · 浏览长树时固定角色标识。

**Departments · 部门树**　Separate expansion from selection and announce selection changes. · 展开与全选拉开距离，播报选中变化。

**Submit · 提交范围**　Warn before switching away from a populated custom selection. · 切出已有勾选的自定义范围前说明提交影响。

## Reference project · 参考项目

[芋道 Yudao · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/b4fe03de77de1383a86a965aeb2d7f37f81ae1e6) · [Reference · 项目参考](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

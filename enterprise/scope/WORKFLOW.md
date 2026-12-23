# ADMIN / 芋道 Yudao · Department access · 角色部门数据范围

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scope)

> What happens to selected departments outside custom scope?　切出自定义范围后，部门选择如何提交？

[yudaocode/yudao-ui-admin-vue3 · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/b4fe03de77de1383a86a965aeb2d7f37f81ae1e6) · [Project reference · 项目参考](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67)

## Review path · 核对路径

Role　角色定位 → Departments　部门树 → Submit　提交范围

### Role　角色定位

The form shows role name, code and scope.　表单同时显示角色名称、标识与权限范围。

[data-permission-form.vue · L135–150](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/system/role/modules/data-permission-form.vue#L135-L150)　`name` `code` `dataScope`

### Departments　部门树

Custom scope reveals separate select-all and expand controls.　自定义范围展示独立的全选和展开开关。

[data-permission-form.vue · L151–174](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/system/role/modules/data-permission-form.vue#L151-L174)　`DEPT_CUSTOM` `treeNodeAll` `deptExpand`

### Submit　提交范围

Only custom scope collects checked IDs. Other scopes send an empty list.　仅自定义范围读取勾选标识，其他范围提交空列表。

[data-permission-form.vue · L55–81](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/system/role/modules/data-permission-form.vue#L55-L81)　`dataScopeDeptIds` `getCheckedKeys` `assignRoleDataScope`

**Verify in source · 源码复核**　Find the empty list initialization and missing-tree guard.　定位空列表初始化与部门树未挂载的处理。

**Scope · 边界**　Runtime data access remains a server decision.　实际数据访问由服务端判定。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。

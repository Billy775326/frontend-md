# OA / 芋道 Yudao · Leave workflow · 请假发起与修订

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-apply)

> Does editing a request launch another approval?　修改申请是否会重新发起流程？

[yudaocode/yudao-ui-admin-vue3 · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/e197572cfff29c73502c73f89cb764d5db0abf2e) · [Project reference · 项目参考](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67)

## Review path · 核对路径

Request　日期校验 → Start　发起选人 → Revise　差异保存

### Request　日期校验

Start and end are required. Original values are retained for editing.　起止时间必填，编辑保留原始值。

[index.vue · L36–52](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/oa/leave/create/index.vue#L36-L52)　`isUpdate` `startTime` `endTime` `originalData`

### Start　发起选人

The create branch handles initiator-selected approvers.　创建分支处理发起人自选审批人。

[index.vue · L70–96](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/oa/leave/create/index.vue#L70-L96)　`startUserSelectAssignees` `createLeave`

### Revise　差异保存

Editing sends the ID and changed fields before returning.　编辑发送编号与变更字段，成功后返回。

[index.vue · L104–123](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/oa/leave/create/index.vue#L104-L123)　`originalData` `updateLeave` `back`

**Verify in source · 源码复核**　Compare the create payload with the update payload.　对照创建与编辑请求载荷。

**Scope · 边界**　Server-side workflow routing requires separate verification.　后端是否重新路由需单独核实。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。

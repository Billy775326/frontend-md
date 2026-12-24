# OA / Task decisions · 审批退回与拒绝

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)

> How does a reviewer send work back to a specific step? · 审批人如何把任务退回到指定节点？

**Role · 岗位**　Approver · 审批人　　**Design language · 设计语言**　Decision form · 审批决策表单

**Same action · 同一步操作**　Choose return · 选择退回

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Task decisions · 审批退回与拒绝 · DESIGN.md](design-en.png)](design-en.png) | [![Task decisions · 审批退回与拒绝 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Expose the target and separate rejection from revision. · 展示退回目标并分开拒绝与修订。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#oa` · Task decisions · 审批退回与拒绝

**Try it · 试一试**　Choose the department lead, change the reason and return the task. Verify the destination and undo. · 选择部门经理，修改理由后退回。核对目标节点并撤销。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[芋道 Yudao · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/9f79968fe6d00e8c3b0f5be3e762a3f99150dc6e) · [Reference · 项目参考](https://doc.iocoder.cn/bpm/task-todo-done/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Task queue · 待办定位 · L205–250](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/task/todo/index.vue#L205-L250)　The approval list exposes process context, initiator and time before handling. · 待办展示流程信息、发起人和时间，提供办理入口。
- [Return task · 退回节点 · L575–595](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/process-instance/detail/modules/operation-button.vue#L575-L595)　Return carries a target task definition and a reason. · 退回请求带有目标节点标识和退回理由。
- [Reject task · 拒绝审批 · L420–432](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/process-instance/detail/modules/operation-button.vue#L420-L432)　Rejection calls a separate operation with revision information. · 拒绝使用独立操作，传递修订信息。

Actual routing and eligible nodes depend on the deployed process model. · 可退回节点、拒绝后的具体路由取决于已部署流程模型。

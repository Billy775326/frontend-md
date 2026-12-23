# OA / 芋道 Yudao · Task decisions · 审批退回与拒绝

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)

> How does a reviewer send work back to a specific step?　审批人如何把任务退回到指定节点？

[yudaocode/yudao-ui-admin-vue3 · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/9f79968fe6d00e8c3b0f5be3e762a3f99150dc6e) · [Project reference · 项目参考](https://doc.iocoder.cn/bpm/task-todo-done/)

**Reading order · 阅读顺序**　Read the work queue first. Distinguish the return target and reason from the rejection action on the detail page.　先在待办清单定位流程摘要与发起人，再在详情页区分退回的目标节点、理由和拒绝动作。

## Page structure · 页面结构

### Task queue　待办定位

The approval list exposes process context, initiator and time before handling.　待办展示流程信息、发起人和时间，提供办理入口。

[index.vue · L205–250](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/task/todo/index.vue#L205-L250)　`processInstance` `startUser` `createTime`

### Return task　退回节点

Return carries a target task definition and a reason.　退回请求带有目标节点标识和退回理由。

[operation-button.vue · L575–595](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/process-instance/detail/modules/operation-button.vue#L575-L595)　`targetTaskDefinitionKey` `returnReason`

### Reject task　拒绝审批

Rejection calls a separate operation with revision information.　拒绝使用独立操作，传递修订信息。

[operation-button.vue · L420–432](https://github.com/yudaocode/yudao-ui-admin-vue3/blob/96de5789c50a6d89b794f5cb4dde65a075467a67/src/views/bpm/process-instance/detail/modules/operation-button.vue#L420-L432)　`rejectTask` `revisionId`

**Scope · 边界**　Actual routing and eligible nodes depend on the deployed process model.　可退回节点、拒绝后的具体路由取决于已部署流程模型。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![芋道 Yudao · Task decisions · 审批退回与拒绝 · DESIGN.md](design.png)

![芋道 Yudao · Task decisions · 审批退回与拒绝 · DESIGN.md + UX.md](design-ux.png)

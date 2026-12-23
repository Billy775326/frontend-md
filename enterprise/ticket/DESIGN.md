# Support / Frappe Helpdesk · Bulk replies · 批量回复工单

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-ticket)

> How does attachment handling relate to the selected tickets?　附件上传和批量回复分别针对哪些工单？

[frappe/helpdesk · 5e185387](https://github.com/frappe/helpdesk/tree/5e1853875e60c480a2758f6d4e96e5170e9ce03d) · [File change · 文件变更 2026-09-12](https://github.com/frappe/helpdesk/commit/7cb87d7185c3b517c82f8fb3e6fb2b9b42524e8b) · [Project reference · 项目参考](https://github.com/frappe/helpdesk/tree/5e1853875e60c480a2758f6d4e96e5170e9ce03d)

**Reading order · 阅读顺序**　Keep the editor, ticket selection and attachment scope visible together.　在编辑区同时核对工单选集与附件范围。

## Page structure · 页面结构

### Draft　回复草稿

Content and attachments use separate storage keys.　回复正文与附件使用独立存储键。

[BulkReplyModal.vue · L51–68](https://github.com/frappe/helpdesk/blob/5e1853875e60c480a2758f6d4e96e5170e9ce03d/desk/src/components/ticket-agent/BulkReplyModal.vue#L51-L68)　`selections` `useStorage` `content` `attachments`

### Upload　逐单上传

The upload function iterates over selected tickets.　上传按选中工单逐个调用。

[BulkReplyModal.vue · L75–85](https://github.com/frappe/helpdesk/blob/5e1853875e60c480a2758f6d4e96e5170e9ce03d/desk/src/components/ticket-agent/BulkReplyModal.vue#L75-L85)　`Promise.all` `ticketId` `uploadFunction`

### Reply　提交回复

The reply payload includes ticket IDs, content and attachment names.　提交载荷包含工单标识、正文和附件名。

[BulkReplyModal.vue · L92–114](https://github.com/frappe/helpdesk/blob/5e1853875e60c480a2758f6d4e96e5170e9ce03d/desk/src/components/ticket-agent/BulkReplyModal.vue#L92-L114)　`ticket_ids` `message` `attachments` `onSuccess`

**Scope · 边界**　No messages or attachments leave this reader.　阅读器不发送消息或附件。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Frappe Helpdesk · Bulk replies · 批量回复工单 · DESIGN.md](design.png)

![Frappe Helpdesk · Bulk replies · 批量回复工单 · DESIGN.md + UX.md](design-ux.png)

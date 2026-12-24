# Support / Bulk replies · 批量回复工单

[Index · 索引](../README.md#service) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-ticket)

> Which tickets will receive this reply and its attachment? · 哪些工单会收到这条回复及其附件？

**Role · 岗位**　Service agent · 服务台专员　　**Design language · 设计语言**　Message composer · 消息编辑器

**Same action · 同一步操作**　Review reply scope · 核对回复范围

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Bulk replies · 批量回复工单 · DESIGN.md](design-en.png)](design-en.png) | [![Bulk replies · 批量回复工单 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Review the selection before reusing a draft. · 复用草稿前先核对接收范围。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#ticket` · Bulk replies · 批量回复工单

**Try it · 试一试**　Attach the FAQ, deselect Ivy and review again. Only HD-74 should remain before simulated sending. · 附上 FAQ，取消勾选 Ivy 后重新复核。模拟发送前应只剩 HD-74。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Frappe Helpdesk · 5e185387](https://github.com/frappe/helpdesk/tree/5e1853875e60c480a2758f6d4e96e5170e9ce03d) · [File change · 文件变更 2026-09-12](https://github.com/frappe/helpdesk/commit/7cb87d7185c3b517c82f8fb3e6fb2b9b42524e8b) · [Reference · 项目参考](https://github.com/frappe/helpdesk/tree/5e1853875e60c480a2758f6d4e96e5170e9ce03d)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Draft · 回复草稿 · L51–68](https://github.com/frappe/helpdesk/blob/5e1853875e60c480a2758f6d4e96e5170e9ce03d/desk/src/components/ticket-agent/BulkReplyModal.vue#L51-L68)　Content and attachments use separate storage keys. · 回复正文与附件使用独立存储键。
- [Upload · 逐单上传 · L75–85](https://github.com/frappe/helpdesk/blob/5e1853875e60c480a2758f6d4e96e5170e9ce03d/desk/src/components/ticket-agent/BulkReplyModal.vue#L75-L85)　The upload function iterates over selected tickets. · 上传按选中工单逐个调用。
- [Reply · 提交回复 · L92–114](https://github.com/frappe/helpdesk/blob/5e1853875e60c480a2758f6d4e96e5170e9ce03d/desk/src/components/ticket-agent/BulkReplyModal.vue#L92-L114)　The reply payload includes ticket IDs, content and attachment names. · 提交载荷包含工单标识、正文和附件名。

No messages or attachments leave this reader. · 阅读器不发送消息或附件。

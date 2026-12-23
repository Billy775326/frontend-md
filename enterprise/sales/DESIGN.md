# CRM / Frappe CRM · Lead sync failures · 线索同步失败

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales)

> Which failed sync can a sales operator retry?　销售运营人员能重试哪条同步记录？

[frappe/crm · 2679242e](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201) · [File change · 文件变更 2026-11-30](https://github.com/frappe/crm/commit/c3ec5ab68a74338ad77048639cec0215bc29b974) · [Project reference · 项目参考](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201)

**Reading order · 阅读顺序**　Move from source-filtered logs to the selected failure and retry result.　从按来源过滤的列表进入失败详情，再确认重试结果。

## Page structure · 页面结构

### Source　同步来源

Log loading is scoped to the selected source.　日志按来源加载。

[FailureLogs.vue · L101–119](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L101-L119)　`source` `lead_data` `traceback` `type`

### Failure　失败详情

Retry visibility checks method availability and sync state.　重试入口检查方法可用性与同步状态。

[FailureLogs.vue · L2–52](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L2-L52)　`selectedLog` `retrySync` `Synced` `traceback`

### Retry　重试结果

Retry has distinct success and error callbacks.　重试分别处理成功与错误。

[FailureLogs.vue · L121–145](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L121-L145)　`retry_sync` `onSuccess` `onError`

**Scope · 边界**　No lead payload or traceback is reproduced.　未复制真实线索内容或错误堆栈。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Frappe CRM · Lead sync failures · 线索同步失败 · DESIGN.md](design.png)

![Frappe CRM · Lead sync failures · 线索同步失败 · DESIGN.md + UX.md](design-ux.png)

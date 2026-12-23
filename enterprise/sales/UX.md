# CRM / Frappe CRM · Lead sync failures · 线索同步失败

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales)

> Which failed sync can a sales operator retry?　销售运营人员能重试哪条同步记录？

[frappe/crm · 2679242e](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201) · [File change · 文件变更 2026-11-30](https://github.com/frappe/crm/commit/c3ec5ab68a74338ad77048639cec0215bc29b974) · [Project reference · 项目参考](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201)

## Interaction proposals · 体验建议

### Source　同步来源

Log loading is scoped to the selected source.　日志按来源加载。

[FailureLogs.vue · L101–119](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L101-L119)　`source` `lead_data` `traceback` `type`

**Proposal · 建议**　Keep the source and failure type visible after navigation.　进入详情后保留来源和失败类型。

### Failure　失败详情

Retry visibility checks method availability and sync state.　重试入口检查方法可用性与同步状态。

[FailureLogs.vue · L2–52](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L2-L52)　`selectedLog` `retrySync` `Synced` `traceback`

**Proposal · 建议**　Show the reason first and restrict sensitive technical details.　优先显示原因，限制敏感技术详情的展示。

### Retry　重试结果

Retry has distinct success and error callbacks.　重试分别处理成功与错误。

[FailureLogs.vue · L121–145](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L121-L145)　`retry_sync` `onSuccess` `onError`

**Proposal · 建议**　Refresh the selected log before enabling another attempt.　再次允许重试前先刷新该日志状态。

**Verify in source · 源码复核**　Locate the synced exclusion and the error callback.　定位已同步排除条件和错误回调。

**Scope · 边界**　No lead payload or traceback is reproduced.　未复制真实线索内容或错误堆栈。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Frappe CRM · Lead sync failures · 线索同步失败 · DESIGN.md](design.png)

![Frappe CRM · Lead sync failures · 线索同步失败 · DESIGN.md + UX.md](design-ux.png)

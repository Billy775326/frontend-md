# CRM / Frappe CRM · Lead sync failures · 线索同步失败

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales)

> Which failed sync can a sales operator retry?　销售运营人员能重试哪条同步记录？

[frappe/crm · 2679242e](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201) · [File change · 文件变更 2026-11-30](https://github.com/frappe/crm/commit/c3ec5ab68a74338ad77048639cec0215bc29b974) · [Project reference · 项目参考](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201)

## Review path · 核对路径

Source　同步来源 → Failure　失败详情 → Retry　重试结果

### Source　同步来源

Log loading is scoped to the selected source.　日志按来源加载。

[FailureLogs.vue · L101–119](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L101-L119)　`source` `lead_data` `traceback` `type`

### Failure　失败详情

Retry visibility checks method availability and sync state.　重试入口检查方法可用性与同步状态。

[FailureLogs.vue · L2–52](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L2-L52)　`selectedLog` `retrySync` `Synced` `traceback`

### Retry　重试结果

Retry has distinct success and error callbacks.　重试分别处理成功与错误。

[FailureLogs.vue · L121–145](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L121-L145)　`retry_sync` `onSuccess` `onError`

**Verify in source · 源码复核**　Locate the synced exclusion and the error callback.　定位已同步排除条件和错误回调。

**Scope · 边界**　No lead payload or traceback is reproduced.　未复制真实线索内容或错误堆栈。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。

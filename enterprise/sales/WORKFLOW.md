# CRM / Lead sync failures · 线索同步失败

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales)

> Which failed sync can a sales operator retry? · 销售运营人员能重试哪条同步记录？

**Role · 岗位**　Sales operations · 销售运营　　**Design language · 设计语言**　Log inspector · 日志检查器

**Same action · 同一步操作**　Inspect the retry condition · 检查重试条件

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Lead sync failures · 线索同步失败 · DESIGN.md](design-en.png)](design-en.png) | [![Lead sync failures · 线索同步失败 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Separate the failure reason from technical details and gate retries. · 分离原因和技术详情，限制重复重试。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#sales` · Lead sync failures · 线索同步失败

**Try it · 试一试**　Compare eu_1 with EU. Retry only after correcting the region and check the log state. · 对比 eu_1 和 EU，修正区域后重试并核对日志状态。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Frappe CRM · 2679242e](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201) · [File change · 文件变更 2026-11-30](https://github.com/frappe/crm/commit/c3ec5ab68a74338ad77048639cec0215bc29b974) · [Reference · 项目参考](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Source · 同步来源 · L101–119](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L101-L119)　Log loading is scoped to the selected source. · 日志按来源加载。
- [Failure · 失败详情 · L2–52](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L2-L52)　Retry visibility checks method availability and sync state. · 重试入口检查方法可用性与同步状态。
- [Retry · 重试结果 · L121–145](https://github.com/frappe/crm/blob/2679242e6b247cab25c26adb6057c5ed77d39201/frontend/src/components/Settings/LeadSyncing/FailureLogs.vue#L121-L145)　Retry has distinct success and error callbacks. · 重试分别处理成功与错误。

No lead payload or traceback is reproduced. · 未复制真实线索内容或错误堆栈。

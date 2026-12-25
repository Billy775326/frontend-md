# CRM / Lead sync failures · 线索同步失败

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales)

> Which failed sync can a sales operator retry? · 销售运营人员能重试哪条同步记录？

**Role · 岗位**　Sales operations · 销售运营　　**Design language · 设计语言**　Log inspector · 日志检查器

**DESIGN.md + UX.md**　Separate the failure reason from technical details and gate retries. · 分离原因和技术详情，限制重复重试。

**Same action · 同一步操作**　Inspect the retry condition · 检查重试条件

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Lead sync failures · 线索同步失败 · DESIGN.md](design-en.png)](design-en.png) | [![Lead sync failures · 线索同步失败 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#sales` · Lead sync failures · 线索同步失败

**Try it · 试一试**　Compare eu_1 with EU. Retry only after correcting the region and check the log state. · 对比 eu_1 和 EU，修正区域后重试并核对日志状态。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../patterns/feedback/retry.md)　Anchor retry to the failed lead beside its corrected region. Check the last sync result before allowing a repeat after a timeout.

线索行内修正地区并重试，超时先查上次同步结果。

## Adaptation notes · 接入其他项目时的建议

**Source · 同步来源**　Keep the source and failure type visible after navigation. · 进入详情后保留来源和失败类型。

**Failure · 失败详情**　Show the reason first and restrict sensitive technical details. · 优先显示原因，限制敏感技术详情的展示。

**Retry · 重试结果**　Refresh the selected log before enabling another attempt. · 再次允许重试前先刷新该日志状态。

## Reference project · 参考项目

[Frappe CRM · 2679242e](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201) · [File change · 文件变更 2026-11-30](https://github.com/frappe/crm/commit/c3ec5ab68a74338ad77048639cec0215bc29b974) · [Reference · 项目参考](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

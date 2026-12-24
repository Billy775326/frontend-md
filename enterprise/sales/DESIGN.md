# CRM / Lead sync failures · 线索同步失败

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales)

> Which failed sync can a sales operator retry? · 销售运营人员能重试哪条同步记录？

**Role · 岗位**　Sales operations · 销售运营　　**Design language · 设计语言**　Log inspector · 日志检查器

## Layout · 版面

Inspect a failure below its log row, correct the source region and retry locally. · 在日志行下方查看失败原因，修正来源区域后本地重试。

**Same action · 同一步操作**　Inspect the retry condition · 检查重试条件

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Lead sync failures · 线索同步失败 · DESIGN.md](design-en.png)](design-en.png) | [![Lead sync failures · 线索同步失败 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Separate the failure reason from technical details and gate retries. · 分离原因和技术详情，限制重复重试。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#sales` · Lead sync failures · 线索同步失败

## Reference project · 参考项目

[Frappe CRM · 2679242e](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201) · [File change · 文件变更 2026-11-30](https://github.com/frappe/crm/commit/c3ec5ab68a74338ad77048639cec0215bc29b974) · [Reference · 项目参考](https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

# QMS / Inspection criteria · 质检判定规则

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)

> How can an inspector distinguish a missing reading from a failed measurement? · 质检员怎样区分漏填读数和测量超限？

**Role · 岗位**　Inspector · 质检员　　**Design language · 设计语言**　Measurement sheet · 测量记录表

**DESIGN.md + UX.md**　Identify blank inputs before evaluating the inclusive limits. · 判定上下界前先定位缺失值。

**Same action · 同一步操作**　Check missing readings · 检查缺失读数

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Inspection criteria · 质检判定规则 · DESIGN.md](design-en.png)](design-en.png) | [![Inspection criteria · 质检判定规则 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#qms` · Inspection criteria · 质检判定规则

**Try it · 试一试**　Leave B blank, then enter 10.2. Record and undo. Try 10.3 to compare the out-of-range result. · 先留空 B，再填 10.2，记录并撤销。试填 10.3 比较超限结果。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../patterns/forms/draft.md)　Locate the missing sample before applying limits. Keep the exact boundary visible with its unit when recording an inclusive result.

先定位漏填样本，判定边界时同时显示单位和是否含端点。

## Adaptation notes · 接入其他项目时的建议

**Inspection · 检验来源**　Keep the source beside the item before entering readings. · 开始录入时同时展示来源单据与物料，减少跨单误录。

**Decision scope · 判定层级**　Label the scope of each override and link the summary to the rejected rows. · 分别标出行级和整单人工覆盖，汇总可定位到拒绝行。

**Numeric limits · 数值边界**　Distinguish missing readings from values outside the interval. · 分别提示缺读数与超出范围，保留原输入。

## Reference project · 参考项目

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-15](https://github.com/frappe/erpnext/commit/a0630a896a3804c585bba488d9c027c72cae0b40) · [Reference · 项目参考](https://docs.frappe.io/erpnext/quality-inspection)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

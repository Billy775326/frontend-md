# MES / Production feedback · 生产报工审核

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)

> Can the operator catch a report that exceeds planned output? · 报工员能否在提交前发现数量超过计划？

**Role · 岗位**　Shop operator · 报工员　　**Design language · 设计语言**　Production counter · 数量录入台

**DESIGN.md + UX.md**　Keep the sum beside both counts and locate missing inputs. · 在两项旁显示合计，定位未填数量。

**Same action · 同一步操作**　Open quantity review · 核对报工数量

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Production feedback · 生产报工审核 · DESIGN.md](design-en.png)](design-en.png) | [![Production feedback · 生产报工审核 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#mes` · Production feedback · 生产报工审核

**Try it · 试一试**　Change rejected units to 6 to exceed the plan. Correct to 4 and submit exactly 50 units. · 把不合格数改为 6 触发超计划提示，改为 4 后提交合计 50 件。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../patterns/forms/draft.md)　Put the reported total beside accepted and rejected units. On an overrun, return to the edited quantity and retain the other count for reconciliation.

良品与不良品旁展示合计，超计划只定位刚改的数量。

## Adaptation notes · 接入其他项目时的建议

**Report list · 报工清单**　Place deletion away from routine editing and retain the selected workstation after closing. · 删除与常用修改分开，关闭窗口后保留工作站定位。

**Output quantities · 合格与不合格**　Keep the total visible during input and flag the operand needing correction. · 录入时就近显示合计，异常直接定位到有问题的分项。

**Review actions · 提交与审核**　Separate reporting and review actions by state and reload the status before a retry. · 按状态切换报工与审核操作，重试前先读取最新状态，防止重复提交。

## Reference project · 参考项目

[KTG MES · b6b128f4](https://github.com/scott1978/ktg-mes-ui/tree/b6b128f4eb11d98f16f10c6302c8818bad51b30d) · [File change · 文件变更 2022-11-05](https://github.com/scott1978/ktg-mes-ui/commit/8f625fd283fcc71d631d97e2fd3751b4d100dbfd) · [Reference · 项目参考](https://github.com/scott1978/ktg-mes)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

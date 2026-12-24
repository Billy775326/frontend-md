# MES / Production feedback · 生产报工审核

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)

> Can the operator catch a report that exceeds planned output? · 报工员能否在提交前发现数量超过计划？

**Role · 岗位**　Shop operator · 报工员　　**Design language · 设计语言**　Production counter · 数量录入台

**Same action · 同一步操作**　Open quantity review · 核对报工数量

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Production feedback · 生产报工审核 · DESIGN.md](design-en.png)](design-en.png) | [![Production feedback · 生产报工审核 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Keep the sum beside both counts and locate missing inputs. · 在两项旁显示合计，定位未填数量。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#mes` · Production feedback · 生产报工审核

**Try it · 试一试**　Change rejected units to 6 to exceed the plan. Correct to 4 and submit exactly 50 units. · 把不合格数改为 6 触发超计划提示，改为 4 后提交合计 50 件。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[KTG MES · b6b128f4](https://github.com/scott1978/ktg-mes-ui/tree/b6b128f4eb11d98f16f10c6302c8818bad51b30d) · [File change · 文件变更 2022-11-05](https://github.com/scott1978/ktg-mes-ui/commit/8f625fd283fcc71d631d97e2fd3751b4d100dbfd) · [Reference · 项目参考](https://github.com/scott1978/ktg-mes)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Report list · 报工清单 · L112–163](https://github.com/scott1978/ktg-mes-ui/blob/b6b128f4eb11d98f16f10c6302c8818bad51b30d/src/views/mes/pro/feedback/index.vue#L112-L163)　The row actions for editing and removal are gated by PREPARE. · 行内修改、删除入口检查 PREPARE 状态。
- [Output quantities · 合格与不合格 · L175–249](https://github.com/scott1978/ktg-mes-ui/blob/b6b128f4eb11d98f16f10c6302c8818bad51b30d/src/views/mes/pro/feedback/index.vue#L175-L249)　The total is read-only. The two quality counts are editable controls. · 报工总数为只读，合格和不合格数量分开录入。
- [Review actions · 提交与审核 · L285–289](https://github.com/scott1978/ktg-mes-ui/blob/b6b128f4eb11d98f16f10c6302c8818bad51b30d/src/views/mes/pro/feedback/index.vue#L285-L289)　Save and submit require preparation outside view mode. Review checks approval state and record identity. · 准备状态且非查看模式可保存提交，审核动作检查审批中状态和记录标识。

This historical UI snapshot cannot establish current server permissions or machine output. · 此处采用历史前端快照，无法据此判断现行服务端权限或设备产量。

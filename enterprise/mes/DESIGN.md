# MES / Production feedback · 生产报工审核

[Index · 索引](../README.md#field) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)

> Can the operator catch a report that exceeds planned output? · 报工员能否在提交前发现数量超过计划？

**Role · 岗位**　Shop operator · 报工员　　**Design language · 设计语言**　Production counter · 数量录入台

## Layout · 版面

Identify the station and order first. Enter qualified and rejected counts together, then review the sum. · 先确认工作站与工单，在同一组输入合格与不合格数量，再核对合计。

**Same action · 同一步操作**　Open quantity review · 核对报工数量

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Production feedback · 生产报工审核 · DESIGN.md](design-en.png)](design-en.png) | [![Production feedback · 生产报工审核 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Keep the sum beside both counts and locate missing inputs. · 在两项旁显示合计，定位未填数量。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#mes` · Production feedback · 生产报工审核

## Reference project · 参考项目

[KTG MES · b6b128f4](https://github.com/scott1978/ktg-mes-ui/tree/b6b128f4eb11d98f16f10c6302c8818bad51b30d) · [File change · 文件变更 2022-11-05](https://github.com/scott1978/ktg-mes-ui/commit/8f625fd283fcc71d631d97e2fd3751b4d100dbfd) · [Reference · 项目参考](https://github.com/scott1978/ktg-mes)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

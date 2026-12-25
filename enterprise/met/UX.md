# BI / Question alerts · 查询提醒

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-met)

> Can the analyst distinguish trigger direction from frequency? · 分析师如何分清触发方向和检查频率？

**Role · 岗位**　Analyst · 分析师　　**Design language · 设计语言**　Alert builder · 提醒配置

**DESIGN.md + UX.md**　Restate trigger direction and frequency together. · 在保存前一并复核方向与检查频率。

**Same action · 同一步操作**　Select below goal · 选择低于目标

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Question alerts · 查询提醒 · DESIGN.md](design-en.png)](design-en.png) | [![Question alerts · 查询提醒 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#met` · Question alerts · 查询提醒

**Try it · 试一试**　Set the goal to 80 and select daily. Check the direction and schedule before saving locally. · 设目标为 80、周期为每天，保存前核对低于目标的触发方向。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../patterns/forms/review.md)　Let the alert summary read the direction, target and cadence together. A changed query needs a fresh metric check before reusing that threshold.

提醒摘要同时核对方向、目标与周期，换查询后复核指标。

## Adaptation notes · 接入其他项目时的建议

**Trigger · 目标方向**　Repeat the selected direction near save. · 保存前重述所选触发方向。

**Schedule · 检查周期**　Translate a custom schedule into readable timing. · 将自定义周期转述为可读的检查时间。

**Save · 创建与更新**　Keep trigger and schedule editable after a failed save. · 保存失败保留触发条件和周期供修改。

## Reference project · 参考项目

[Metabase · 946506f5](https://github.com/metabase/metabase/tree/946506f58eccd6b1017181379a9eddaa6e99ec97) · [File change · 文件变更 2026-11-13](https://github.com/metabase/metabase/commit/a5bb0cb88269ae5c9ce744d3f15a38df197e181a) · [Reference · 项目参考](https://github.com/metabase/metabase/tree/946506f58eccd6b1017181379a9eddaa6e99ec97)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

# BI / Question alerts · 查询提醒

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-met)

> Can the analyst distinguish trigger direction from frequency? · 分析师如何分清触发方向和检查频率？

**Role · 岗位**　Analyst · 分析师　　**Design language · 设计语言**　Alert builder · 提醒配置

**Same action · 同一步操作**　Select below goal · 选择低于目标

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Question alerts · 查询提醒 · DESIGN.md](design-en.png)](design-en.png) | [![Question alerts · 查询提醒 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Restate trigger direction and frequency together. · 在保存前一并复核方向与检查频率。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#met` · Question alerts · 查询提醒

**Try it · 试一试**　Set the goal to 80 and select daily. Check the direction and schedule before saving locally. · 设目标为 80、周期为每天，保存前核对低于目标的触发方向。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Metabase · 946506f5](https://github.com/metabase/metabase/tree/946506f58eccd6b1017181379a9eddaa6e99ec97) · [File change · 文件变更 2026-11-13](https://github.com/metabase/metabase/commit/a5bb0cb88269ae5c9ce744d3f15a38df197e181a) · [Reference · 项目参考](https://github.com/metabase/metabase/tree/946506f58eccd6b1017181379a9eddaa6e99ec97)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Trigger · 目标方向 · L72–89](https://github.com/metabase/metabase/blob/946506f58eccd6b1017181379a9eddaa6e99ec97/frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx#L72-L89)　Trigger labels distinguish exceeding and falling below a goal. · 触发文案区分高于和低于目标。
- [Schedule · 检查周期 · L91–98](https://github.com/metabase/metabase/blob/946506f58eccd6b1017181379a9eddaa6e99ec97/frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx#L91-L98)　The schedule options include intervals and cron. · 周期选项包含固定间隔与 cron。
- [Save · 创建与更新 · L215–239](https://github.com/metabase/metabase/blob/946506f58eccd6b1017181379a9eddaa6e99ec97/frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx#L215-L239)　Create and edit use separate calls and surface errors. · 创建与编辑分别调用接口并处理失败。

No alert is scheduled and no message is sent. · 未创建提醒或发送消息。

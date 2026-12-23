# BI / Metabase · Question alerts · 查询提醒

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-met)

> Can the analyst distinguish trigger direction from frequency?　分析师如何分清触发方向和检查频率？

[metabase/metabase · 946506f5](https://github.com/metabase/metabase/tree/946506f58eccd6b1017181379a9eddaa6e99ec97) · [File change · 文件变更 2026-11-13](https://github.com/metabase/metabase/commit/a5bb0cb88269ae5c9ce744d3f15a38df197e181a) · [Project reference · 项目参考](https://github.com/metabase/metabase/tree/946506f58eccd6b1017181379a9eddaa6e99ec97)

## Interaction proposals · 体验建议

### Trigger　目标方向

Trigger labels distinguish exceeding and falling below a goal.　触发文案区分高于和低于目标。

[CreateOrEditQuestionAlertModal.tsx · L72–89](https://github.com/metabase/metabase/blob/946506f58eccd6b1017181379a9eddaa6e99ec97/frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx#L72-L89)　`goal_above` `goal_below` `isMetric`

**Proposal · 建议**　Repeat the selected direction near save.　保存前重述所选触发方向。

### Schedule　检查周期

The schedule options include intervals and cron.　周期选项包含固定间隔与 cron。

[CreateOrEditQuestionAlertModal.tsx · L91–98](https://github.com/metabase/metabase/blob/946506f58eccd6b1017181379a9eddaa6e99ec97/frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx#L91-L98)　`hourly` `daily` `weekly` `monthly` `cron`

**Proposal · 建议**　Translate a custom schedule into readable timing.　将自定义周期转述为可读的检查时间。

### Save　创建与更新

Create and edit use separate calls and surface errors.　创建与编辑分别调用接口并处理失败。

[CreateOrEditQuestionAlertModal.tsx · L215–239](https://github.com/metabase/metabase/blob/946506f58eccd6b1017181379a9eddaa6e99ec97/frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx#L215-L239)　`isEditMode` `updateNotification` `createNotification` `errorText`

**Proposal · 建议**　Keep trigger and schedule editable after a failed save.　保存失败保留触发条件和周期供修改。

**Verify in source · 源码复核**　Find the direction keys and both save branches.　找出方向键与两条保存路径。

**Scope · 边界**　No alert is scheduled and no message is sent.　未创建提醒或发送消息。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Metabase · Question alerts · 查询提醒 · DESIGN.md](design.png)

![Metabase · Question alerts · 查询提醒 · DESIGN.md + UX.md](design-ux.png)

# Todoist · Capture a task quickly

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md)

**快速记录待办** — 暖白底单一红色入口优先记录标题，移除识别出的日期不破坏原文。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/todoist/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-todoist) · [Run locally · 离线试用](../../examples/gallery/README.md)

A writer uses Friday in the title of a recurring report without intending to set a due date.

**Same action · 同一步操作**　`Remove date` → `No due date`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Todoist · DESIGN.md](../../docs/gallery/todoist-design.png)](../../docs/gallery/todoist-design.png) | [![Todoist · DESIGN.md + UX.md](../../docs/gallery/todoist-design-ux.png)](../../docs/gallery/todoist-design-ux.png) |

Review the exact typed title and inferred date as separate values. Removing the suggestion should leave the word Friday in the original text. 把识别到的日期与标题分开复核，移除提醒不会删掉标题里的星期五。

### Try it · 试一试

**给参与者的任务**　标题写的是周五简报，但你还没定截止日。怎样保留这几个字并取消日程安排？

**试走路径**　去掉自动日期，预览任务，恢复建议后核对标题中的 Friday 没有丢。

`Remove date` → `Preview task` → `Edit task` → `Restore suggestion`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview task` → `Due · Friday`　·　Undo / 返回　`Edit task`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L597) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L182) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L219) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L134)

</details>

<!-- gallery:end -->

## Visual evidence

A single tactile red action stands out on warm neutral surfaces and pastel tiles.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L508) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L569)

## Proposed interaction

Focus the task name first. Offer date and project as optional chips, with a preview of interpreted dates.

## Trade-off

A required multi-field form interrupts quick capture.

## Acceptance case

Remove an inferred date before saving and verify the unmodified title survives.

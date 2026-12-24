# IBM · Compare monitoring runs

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md)

**跨行比较监测批次** — 平面表格对齐批次与时间，任务名进入详情，避免重复入口挤占数据列。

**Task** — Operators compare the most recent run across many monitoring tasks, then inspect an outlier. This is a working hypothesis for the sample. Test it with operators before applying it to another product.

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/ibm/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-ibm) · [Run locally · 离线试用](../../examples/gallery/README.md)

Compare both batches, filter to Atlas, open the completed task and cancel a rename. Clear the filter and inspect the running task.

**Same action · 同一步操作**　`Search visibility` → `Task #2`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![IBM · DESIGN.md](../../docs/gallery/ibm-design.png)](../../docs/gallery/ibm-design.png) | [![IBM · DESIGN.md + UX.md](../../docs/gallery/ibm-design-ux.png)](../../docs/gallery/ibm-design-ux.png) |

Keep task names as the row entry and compare planned versus remaining work by model. Leave editing out of running rows. 用任务名进入详情，在表格原位切换剩余题数。运行中不放编辑和删除入口。

### Try it · 试一试

**给参与者的任务**　哪批采样还没结束？试着给已经完成的任务换个名字，先不要保存。返回时你还在看哪批任务？

**试走路径**　先比较剩余题数，再筛选 Atlas。打开已完成的任务，清空名称触发校验，取消并返回。核对原名、查询条件和焦点，再验证运行中任务没有改名按钮。

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show remaining questions` → `8 left`　·　Undo / 返回　`Show progress`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L885) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/ibm.js#L1)

</details>

<!-- gallery:end -->

## Visual evidence

The [IBM visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md) describes flat tiers, a blue accent, square controls and gray dividers. Its Known Gaps section explicitly leaves out product data tables. The following behavior is our proposal. Use the host application's table, layer and focus conventions.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L352) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L410)

## Proposed interaction

Use the task name as the single route to its result.

The table below describes the [management demo](../../examples/queue/index.html). The [gallery](../../ux/media/ibm/UX.md) opens the selected record below the comparison and keeps renaming local.

| Intent | Placement and behavior |
| --- | --- |
| Compare | Align name, provider/model, latest batch and last run. Keep status text and sample counts visible. No action column. |
| Inspect | The task name opens results in a named dialog. A second “Enter task” link would go to the same place. Support distinct scoped links only if they lead to a filtered result. |
| Verify setup | Show the plan in the result detail. If research shows frequent plan comparison, promote a read-only preview or an aligned plan field. |
| Manage | Keep Rename and Move to trash with the inspected record. Explain the lock during active runs. Use a separate confirmation for removal. |
| Start or recover | Create at collection level. Restore only from Trash. Keep search and return focus when leaving detail. |
| Narrow width | Group each record with labeled values. Keep all comparisons readable without scrolling the whole page. |

## Trade-off

Repeated row menus would cost space without helping this comparison task. If operators routinely edit across rows, test a direct row action against this placement. Measure time and mistakes for both comparison and maintenance.

## Acceptance case

Compare two counts without opening detail, then inspect one task, cancel a rename and return to the same name. In the active list, each row has exactly one interactive target for this single-model fixture.

[Example workflow](../../docs/ui.md) · [Browser checks](../../tests/queue.mjs)

# IBM · Compare monitoring runs

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md)

**跨行比较监测批次** — 平面表格对齐批次与时间，任务名进入详情，避免重复入口挤占数据列。

**Task** — Operators compare the most recent run across many monitoring tasks, then inspect an outlier. This is a working hypothesis for the sample. Test it with operators before applying it to another product.

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Duplicate links and competing row actions · 入口重复，低频操作挤占信息列

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![IBM · Duplicate links and competing row actions](../../docs/gallery/ibm-before.png) | ![IBM · Search visibility](../../docs/gallery/ibm-ui.png) | ![IBM · Task #2](../../docs/gallery/ibm-ux.png) |

**Try · 试一试**　`Search visibility` → `Task #2`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-media)

<!-- gallery:end -->

## Visual evidence

The [IBM visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md) describes flat tiers, a blue accent, square controls and gray dividers. Its Known Gaps section explicitly leaves out product data tables. The following behavior is our proposal. Use the host application's table, layer and focus conventions.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L352) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L410)

## Proposed interaction

Use the task name as the single route to its result.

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

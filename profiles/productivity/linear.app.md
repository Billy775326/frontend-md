# Linear · Review successive monitoring plans

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md)

**连续审阅监测计划** — 深灰列表配常驻详情，连续审阅时切换选中项，过滤后同步更新计划。

**Task** — A reviewer moves through several results in sequence and checks each plan before moving on. Verify this assumption before adopting the layout.

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/linear.app/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-linear-app) · [Run locally · 离线试用](../../examples/gallery/README.md)

Review the two mobile plans with the arrow keys. Mark a plan reviewed, filter to running tasks and reverse the review.

**Same action · 同一步操作**　`Mobile support answers` → `#3 · Complete`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Linear · DESIGN.md](../../docs/gallery/linear.app-design.png)](../../docs/gallery/linear.app-design.png) | [![Linear · DESIGN.md + UX.md](../../docs/gallery/linear.app-design-ux.png)](../../docs/gallery/linear.app-design-ux.png) |

Move between the two selected plans without leaving the split view. Recalculate remaining questions from the active result and retain the mobile scope. 在常驻详情中核对剩余问题，切换任务时更新对应计划和题数，保留移动端范围。

### Try it · 试一试

**给参与者的任务**　审阅客服计划，再只查还在执行的工作。现在回去撤销那次审阅，哪条计划仍在运行？

**试走路径**　切换到 Atlas，标记已审，再只看运行中。核对计划、问题与按钮同步切到 Orion。恢复全部后只撤销 Atlas 的审阅。

**Reset for a separate trial · 重置后另试**

**UX.md**　`Inspect question plan` → `Orion · 8 pending`　·　Undo / 返回　`Hide plan`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L533) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/linear.app.js#L1)

</details>

<!-- gallery:end -->

## Visual evidence

The [Linear visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md) describes dark surfaces, thin dividers and restrained lavender emphasis. The reference covers marketing pages. The split view and its keyboard behavior are decisions for this example.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md?plain=1#L349) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md?plain=1#L409)

## Proposed interaction

Keep the selected plan beside a compact task list.

The table below describes the [management demo](../../examples/queue/index.html). The [gallery](../../ux/productivity/linear.app/UX.md) stacks the plan under the list on small screens and keeps review decisions per task.

| Intent | Placement and behavior |
| --- | --- |
| Scan | Put name, status and model in a compact list. Indicate the current record using a marker, surface change and programmatic state. |
| Inspect repeatedly | On wide screens, select a name to replace a persistent inspector. Keep focus on the name for continued traversal. The inspector holds the plan, run time and counts. |
| Manage | One action set belongs to the current inspector. Resolve actions against its stable record ID. When a filter removes the selection, select the first match or clear detail. |
| Start or recover | Keep creation and Trash at collection scope. Keep destructive actions away from selection targets. |
| Narrow width | Replace the inspector with a dialog. Preserve the selected identity when crossing the breakpoint. On return, restore the invoking name. |

## Trade-off

A wide comparison grid would reduce the room for reading a plan. For side-by-side run comparisons, choose the table profile instead. A dark theme alone does not justify a split view.

## Acceptance case

Move between two tasks without dismissing a layer. Filter the current task away and verify that the previous plan and its actions disappear. Repeat at narrow width and confirm focus returns.

[Example workflow](../../docs/ui.md) · [Browser checks](../../tests/queue.mjs)

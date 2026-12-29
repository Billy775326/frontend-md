# Linear · Review successive monitoring plans

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md?plain=1#L349) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md?plain=1#L409)

**给参与者的任务**　审阅客服计划，再只查还在执行的工作。现在回去撤销那次审阅，哪条计划仍在运行？

**连续审阅监测计划**　深灰列表配常驻详情，连续审阅时切换选中项，过滤后同步更新计划。

## Reviewer and purpose · 连续审阅

A shift lead checks the sampling plan for each mobile task. The work is sequential. They need to know which task owns the visible question, whether it has been reviewed and where to continue after narrowing the list. The frequency of keyboard traversal is a hypothesis.

**体验目标**　让审阅人始终知道正在读哪条计划、还剩哪条没审。批次“运行完成”和人工“已经审阅”是两件独立的事。

## Review one plan, then the next

The queue owns selection by task ID. A plan owns its provider, model, sample question, run state and time. Review decisions live in a set of task IDs for this visit. The completed badge describes execution alone.

1. Open Mobile. Read the first plan and inspect the pending count for Orion.
2. Choose Mobile support answers. The base puts the plan after the list. In UX use Arrow Up or Arrow Down on a task to change the adjacent plan without moving keyboard focus into it.
3. Mark the second plan reviewed. The review total counts both tasks, even under a filter. Running only excludes Atlas. Orion replaces every detail and action associated with Atlas.
4. Restore All tasks, select the second task and undo its review. Back to tasks returns focus to the selected name. At 700 px and below the gallery stacks the plan and focuses its return control on explicit selection.

When a live update removes the last match, leave a clear-filter action and no actionable stale plan. If a review write fails, retain its identity and allow retry only for that record. The demo simulates local review failures, task completion and empty results. The separate [queue demo](../../../examples/queue/index.html) explores modal detail and persistence failures in memory.

**试走路径**　切换到 Atlas，标记已审，再只看运行中。核对计划、问题与按钮同步切到 Orion。恢复全部后只撤销 Atlas 的审阅。

## Transfer and evaluation · 迁移与验证

For support triage bind each reply to a case ID. For comparing several counts, try the [IBM workflow](../../media/ibm/UX.md). Ask the reviewer to identify the failed record after changing filters.

用于客服分诊时按工单编号保存回复。跨行比较数据时可试用 IBM 方案。请审阅人切换筛选后指出保存失败的记录。

Ask someone to review support, inspect active work, then correct the prior decision. Record wrong-record actions, unintentional focus transfers and whether they can name the remaining task without reopening the queue.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Let the selected dark row own a single reading pane. At phone width open that plan in sequence and return to its row. For comparing totals, switch to a grid. See [queue and plan states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/linear.app/DESIGN.md).

详情归属选中行，窄屏逐条阅读并原位返回。跨行比总量改用表格。

## Design preservation · 视觉保护

The [Linear visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md) describes dark surfaces, thin dividers and restrained lavender emphasis. The reference covers marketing pages. The split view and its keyboard behavior are decisions for this example.

Keep the selected plan beside a compact task list.

**Trade-off** — A wide comparison grid would reduce the room for reading a plan. For side-by-side run comparisons, choose the table profile instead. A dark theme alone does not justify a split view.

## Keep triage continuous

Move between the two selected plans without leaving the split view. Recalculate remaining questions from the active result and retain the mobile scope.

Arrow navigation should follow visible tasks by ID. If filtering removes the current match, clear its plan and choose the next visible task explicitly. Restore the row on return from detail on a phone.

**交互取舍**　在常驻详情中核对剩余问题，切换任务时更新对应计划和题数，保留移动端范围。

## Access and trust · 可访问性与信任

When the queue narrows, announce the replacement task and its review state together. Moving the active plan must never mark it reviewed. Test with two identically named tasks.

## Reference and proposed test · 参考依据与验证提案

[Linear Inbox](https://linear.app/docs/inbox)　Inbox actions can target one selected notification. A monitoring plan adds a different decision. Finish a run in the background while the reviewer reads it. The human review marker must remain unchanged.

后台执行结束时，人工审阅标记仍应保持原状。

## Run completion and review writes · 运行结束与审阅保存

1. Treat sample execution, human review and the current filter as independent. Finishing Orion updates 4 of 12 to 12 of 12. Restarting the sample restores the original progress. Neither operation changes a review.
2. Bind a simulated failure, pending retry and undo to a task ID. When two titles match, expose the number and model in each accessible name. A failed undo keeps the reviewed marker until retry succeeds.
3. If the last running task finishes, remove the plan and its controls and focus Clear filter. Clearing selects a visible task. Escape from a plan returns to its own task. Arrow keys in the UX edition stay within the filtered queue.

### 中文操作规则

1. 采样执行、人工审阅和筛选相互独立。结束 Orion 样本时进度从 4/12 变为 12/12，重启样本恢复原进度，两者均不改审阅状态。
2. 模拟失败、重试和撤销绑定任务编号。同名时无障碍名称同时包含编号与模型。撤销失败时保留已审标记，直至重试成功。
3. 最后一条运行中任务结束时移除计划和操作，焦点落在清除筛选。清除后选中一条可见任务。按 Escape 从计划返回对应行。体验版方向键仅在筛选后的队列中移动。

[Example · 示例实现](../../../examples/gallery/journeys/linear.app.js) · [Browser checks · 浏览器验证](../../../tests/linear.app.mjs)

## Acceptance

Move between two tasks without dismissing a layer. Filter the current task away and verify that the previous plan and its actions disappear. Repeat at narrow width and confirm focus returns.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#linear.app`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Mobile support answers** and check for **#3 · Complete**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Inspect question plan**. Look for **Orion · 8 pending**.
3. Use **Hide plan** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-linear-app) · [Profile](../../../profiles/productivity/linear.app.md) · [All UX specs](../../README.md#productivity)

[Browser checks](../../../tests/journeys.mjs) · [How to evaluate](../../../FRONTEND.md) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

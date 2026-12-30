# IBM · Compare monitoring runs

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L352) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L410)

**给参与者的任务**　哪批采样还没结束？试着给已经完成的任务换个名字，先不要保存。返回时你还在看哪批任务？

**跨行比较监测批次**　平面表格对齐批次与时间，任务名进入详情，避免重复入口挤占数据列。

## Operator and purpose · 跨行比较

An operations analyst scans the latest mobile runs. They must identify unfinished sampling, verify its plan and occasionally rename a completed task. The costliest mistakes are treating a running batch as final or changing a different record after filtering. We assume comparison is more frequent than maintenance.

**体验目标**　不用逐个进入详情就能判断进度。维护动作只作用于已核对的任务，取消后仍然回到原来的筛选结果。

## From comparison to a safe correction

| Intent | Decision and location | Feedback and recovery |
| --- | --- | --- |
| Compare | Read two records on the same UTC basis. In UX switch the whole column between completed and remaining work. | Search has 4 of 12 done. Support has 8 of 8. The remaining counts are eight and zero. |
| Inspect | Use the task name once. The gallery opens an inline detail, preserving the rows. | Task #2 shows the sampling plan and a running lock. UX also exposes a sample and outstanding count. |
| Narrow | Filter by Atlas or a task name. | An empty result has a clear action. A changed query clears stale detail. |
| Correct | Open task #3, then Rename. Keep the draft separate from the saved name. | Empty or duplicate names keep the editor open. Cancel discards the draft. Save retains the ID and explains any filter reset needed to reveal the new name. |

Task creation, removal and recovery belong to the [management walkthrough](../../../docs/ui.md). Those operations have no repeated shortcuts in the comparison rows. A real service must authorize the action, check run state and reject stale writes. A browser lock cannot enforce that policy.

**试走路径**　先比较剩余题数，再筛选 Atlas。打开已完成的任务，清空名称触发校验，取消并返回。核对原名、查询条件和焦点，再验证运行中任务没有改名按钮。

## Transfer and evaluation · 迁移与验证

An inventory list can reuse aligned totals and a single item entry. If operators primarily correct counts across rows, compare inline editing with detail editing. In a multi-model run, keep a model link only if it opens a distinct scoped result.

Ask an operator which run needs attention, then ask them to check a proposed name without saving. Record unnecessary detail visits, wrong-record attempts, any lost filter and the final ID. A quick completion with the wrong record is a failure.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep batch progress in aligned cells and filters above the grid. Only add a workspace toggle when operators switch modules. It belongs to navigation, outside the action column. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/ibm/DESIGN.md).

批次进度留在对齐列。只有跨模块工作台才需要侧栏开关，开关归导航标题行。

## Design preservation · 视觉保护

The [IBM visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md) describes flat tiers, a blue accent, square controls and gray dividers. Its Known Gaps section explicitly leaves out product data tables. The following behavior is our proposal. Use the host application's table, layer and focus conventions.

Use the task name as the single route to its result.

**Trade-off** — Repeated row menus would cost space without helping this comparison task. If operators routinely edit across rows, test a direct row action against this placement. Measure time and mistakes for both comparison and maintenance.

## Protect the scan path

Keep task names as the row entry and compare planned versus remaining work by model. Leave editing out of running rows.

Use the task name as the single detail entry. Keep last run, time zone and batch totals aligned. Put editing and removal in detail with permission checks. A failed refresh keeps the last known run labeled with its timestamp.

**交互取舍**　用任务名进入详情，在表格原位切换剩余题数。运行中不放编辑和删除入口。

## Access and trust · 可访问性与信任

During rename keep a single editable row identity. Test a long title and a duplicate, then cancel. Announce a cleared search if saving a new name removes its only match.

## Reference and proposed test · 参考依据与验证提案

[Carbon left panel](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines)　Carbon distinguishes product navigation from a global header. Our comparison page has no module switch. For a larger product, try the [separate navigation exercise](https://github.com/Billy775326/frontend-md/wiki/Workspace-navigation) with a filter and note intact.

表格里无需放工作区开关。跨模块时另验收导航，切换前后核对筛选和备注。

## Working with a stale snapshot · 快照过期时的操作

1. Start at 09:36 UTC. In UX the count switch changes both rows and their segments together. Keep the plan in detail on a completed basis. A filter for Atlas scopes the table to task #3 while the refresh time describes the full snapshot.
2. Edit only the completed task. Lock the filter and both task links until save or cancel. Escape drops the draft first, then closes detail and returns focus to its task name. An invalid name keeps focus in the field.
3. In Local simulation, arm **Fail next refresh**. A failed refresh consumes the switch and preserves counts, query, task ID and draft. Refuse saves through both Enter and the button until a successful refresh. Cancel remains available.
4. Retry to load the second fixture at 09:42 UTC. Search advances to 7 of 12 with five left. Support stays at 8 of 8. Further refreshes read the same snapshot. Verify the draft, save and check task #3 in the filtered list.

### 中文操作规则

1. 初始快照为 09:36 UTC。UX 版切换计数时，两行数值与分段同步更换口径，详情仍按已完成量展示。筛选 Atlas 后表中只剩任务 #3，刷新时间仍对应整个快照。
2. 只允许修改已完成的任务。编辑期间锁定筛选和任务入口。第一次按 Escape 放弃草稿，再按一次关闭详情并聚焦原任务名。名称不合法时焦点留在输入框。
3. 在 Local simulation 开启 **Fail next refresh**，下一次刷新失败后自动解除。保留计数、筛选、任务编号和草稿。重试成功前用回车或按钮均无法保存，仍可取消。
4. 重试载入 09:42 UTC 的第二份模拟快照。搜索任务变为已完成 7/12，剩余 5 题。支持任务保持 8/8。再次刷新仍读取这份快照。核对草稿，保存后在筛选结果中确认任务 #3。

[Example · 示例实现](../../../examples/gallery/journeys/ibm.js) · [Browser checks · 浏览器验证](../../../tests/ibm.mjs)

## Acceptance

Compare two counts without opening detail, then inspect one task, cancel a rename and return to the same name. In the active list, each row has exactly one interactive target for this single-model fixture.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ibm`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Search visibility** and check for **Task #2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show remaining questions**. Look for **8 left**.
3. Use **Show progress** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ibm) · [Profile](../../../profiles/media/ibm.md) · [All UX specs](../../README.md#media)

[Browser checks](../../../tests/journeys.mjs) · [How to evaluate](../../../FRONTEND.md) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

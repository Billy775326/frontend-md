# HashiCorp · Review infrastructure changes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L422)

**给参与者的任务**　这批变更里哪一项会删掉资源，影响哪个环境？只看这一项时还能说出整批规模吗？

## 基础设施变更审核 · User decision

An operator needs to isolate destructive plan entries while retaining the total scope of a staging change.

**体验目标**　产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。

## Journey · 操作路径

**试走路径**　只看删除项，确认资源所属环境，再回到完整计划清点三类变更。

`Removals only` → `Review removal` → `All changes`

After **Review removal** look for `cache.legacy` · After **All changes** look for `1 add`.

## Transfer and evaluation · 迁移与验证

Ask what happens to cache.legacy in each workspace. After a review mark, ask what has actually changed. Check whether the reviewer separates a staging deletion, a sandbox resize and a local review record. 请说明两个工作区中同名缓存会发生什么变化，再询问标记审核后实际发生了什么。观察能否区分预发布环境的删除、沙箱扩容和本地审核记录。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep the complete change totals above the destruction filter. Changing workspaces invalidates that plan even if the resource names match. See [plan review states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/hashicorp/DESIGN.md).

筛删除项仍保留全量统计，换工作区后旧计划失效。

## Design preservation · 视觉保护

Product-specific accents divide a black canvas into recognizable tool contexts.

Show environment and affected resources above the plan. Use text and symbols for additions and removals.

**Trade-off** — Reusing product colors for severity creates ambiguous warnings.

## Inspect destructive changes

Keep the destructive resource name in a dedicated review line. Summarize the whole plan separately from the active filter.

Use words alongside diff signs. On stale plans require regeneration before applying. Keep the environment and total removal count visible while the plan scrolls.

**交互取舍**　单独核对将删除的资源，筛选仅删除项时依然可见整体增改删数量。

## Scope of a review · 审核范围

1. Start on Staging plan 18. Derive the total and deletion count from all three proposed changes. Removals only narrows the list to cache.legacy. Keep the environment, plan number and total scope above it.
2. Opening the enhanced review names the exact resource, explains the loss of cached entries and leaves the plan unchanged. Mark removal reviewed records a local decision for that plan. Undo removes the mark. Escape closes the review and restores trigger focus.
3. Switching filters preserves a review of the same plan. Switching workspaces starts a new plan, clears the filter and discards the previous mark. Sandbox proposes a resize of the same cache. Its removal filter returns zero of two changes.
4. Simulate workspace change invalidates the plan. Hide the stale resource rows, filters and review controls. Regeneration supplies a new number and restores the full list with no review mark.
5. Both workspaces are local samples. The page cannot apply a plan. A connected product must validate the plan revision and authorization again before execution.

### 中文操作规则

1. 初始为预发布工作区的计划 18。按全部三项变更计算总量和删除数。仅看删除项时只显示 cache.legacy，上方保留环境、编号和全量范围。
2. 增强版展开审核时注明资源名和缓存内容丢失的后果，计划本身保持不变。审核标记仅记录该计划的本地判断，支持撤销。按 Esc 收起并聚焦原按钮。
3. 切换筛选保留同一计划的标记。切换工作区会产生新计划，清空筛选与原标记。沙箱对同名缓存只扩容，删除筛选结果为两项中的零项。
4. 模拟工作区变化后，计划失效。隐藏过期资源、筛选与审核操作。重新生成后分配新编号，恢复完整列表，不继承审核标记。
5. 两个工作区均为本地样本，页面不能执行计划。实际接入的产品在执行前须重新检查计划版本和授权。

[Example · 示例实现](../../../examples/gallery/hashicorp.js) · [Browser checks · 浏览器验证](../../../tests/hashicorp.mjs)

## Acceptance

Filter to removals and confirm the overall pending count remains visible.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#hashicorp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Removals only** and check for **1 of 3 changes**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review removal**. Look for **1 add · 1 edit · 1 delete**.
3. Use **Close removal review** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-hashicorp) · [Profile](../../../profiles/infrastructure/hashicorp.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

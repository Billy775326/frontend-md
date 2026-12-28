# Mixpanel · Investigate funnel drop-off

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L490) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L554)

**给参与者的任务**　回访人群的完成率基于多少访客？请解释分母和时间窗，再对比新访客。

## 漏斗流失分析 · User decision

A growth analyst needs to compare abandonment across cohorts of unequal sizes.

**体验目标**　浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。

## Journey · 操作路径

**试走路径**　看流失人数，切换到回访用户，核对七天窗口和分母，再切回。

`Show drop-offs` → `Returning` → `New visitors`

After **Returning** look for `96 / 120` · After **New visitors** look for `240 before start`.

## Transfer and evaluation · 迁移与验证

Ask why losing 12 people twice gives different percentages. Listen for 120 visitors and 108 starters in the same window. Then ask whether an empty cohort implies a failed onboarding experience. 询问两段各流失 12 人为何比例不同，观察是否能说出同一窗口内 120 位访客和 108 位已开始用户，再询问空人群能否说明引导过程失败。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Bind cohort and time window to the full funnel. If a step uses a different denominator, annotate that step before comparing conversion. See [funnel and picker states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/mixpanel/DESIGN.md).

人群和时间窗控制整条漏斗，异分母在步骤处说明。

## Design preservation · 视觉保护

Fine pale rules and restrained gray pills support a sequence of analytical decisions.

Put cohort controls over aligned funnel steps. Selecting a drop reveals its denominator and time window.

**Trade-off** — An isolated percentage card hides the population being counted.

## Guard cohort comparisons

Show loss at each transition alongside overall conversion. Recalculate drop-offs from the selected cohort within the same seven days.

Show cohort size and time window above the first step. A zero denominator means conversion is unavailable. Keep raw counts alongside percentages even when steps stack.

**交互取舍**　按漏斗相邻步骤计算流失人数，切换访客群后分母和流失值一起变化。

## Which population is counted? · 分母来自哪一步

1. Count unique visitors within one selected window. In the last seven days 96 of 120 returning visitors finish. Of the 108 who started, 96 finish. Label the two rates 80% and 88.9% with their respective bases.
2. Open the window picker on the selected period. Use arrows, Home and End to move focus. Confirm with Enter, Space or a tap. Escape cancels and returns focus. Leaving the picker or clicking outside closes it without changing the window.
3. Show drop-offs subtracts consecutive counts. Select either transition to inspect its base. Losing 12 before start is 10% of 120. Losing 12 before completion is 11.1% of 108. Retain the selected transition while changing cohort or window. Escape closes the picker before the analysis.
4. A zero count with a positive denominator is 0%. Compare returning visitors in Previous 7 days with Launch day. The first has 0 of 50 completions. The second has no visitors, so no conversion rate is defined. On Launch day new visitors have a visit base but no starter base.
5. Windows are named snapshots of fictional counts. Switching windows does not request live analytics. Round only the displayed rates to at most one decimal place.

### 中文操作规则

1. 在同一时间窗口按访客去重。最近七天的 120 位回访用户中有 96 位完成，108 位开始者中有 96 位完成。两种完成率分别为 80% 和 88.9%，各自标明分母。
2. 展开时间窗后聚焦所选项。方向键、Home 和 End 移动焦点，回车、空格或点按确认。Esc 取消并恢复焦点，移出或点击外部关闭且不改变窗口。
3. 展开流失后按相邻两步人数相减。选择阶段可核对分母。开始前流失 12 人，占 120 人的 10%。完成前流失 12 人，占 108 人的 11.1%。切换人群或时间窗时保留所选阶段。Esc 优先关闭时间窗浮层。
4. 分母为正且分子为零时显示 0%。回访用户在上一个七天窗口为 50 人中完成 0 人，上线日无人访问，无法计算转化率。上线日新访客有访问人数但没有开始者。
5. 时间窗使用固定的虚构样本，切换时不请求真实分析服务。只在展示时将百分比保留至多一位小数。

[Example · 示例实现](../../../examples/gallery/mixpanel.js) · [Browser checks · 浏览器验证](../../../tests/mixpanel.mjs)

## Acceptance

Change cohorts and verify both numerator and denominator refresh before comparison.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mixpanel`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Returning** and check for **96 / 120**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show drop-offs**. Look for **240 before start**.
3. Use **Hide drop-offs** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mixpanel) · [Profile](../../../profiles/infrastructure/mixpanel.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

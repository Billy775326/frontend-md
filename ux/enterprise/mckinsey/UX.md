# McKinsey · Inspect a research exhibit

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md?plain=1#L416) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md?plain=1#L480)

**给参与者的任务**　把季度报告中的混合办公比例换成团队数。你依据的样本有多大？

## 研究图表核验 · User decision

An executive needs to verify a percentage in a quarterly report against the sample size.

**体验目标**　轻量大标题引入报告，编号图表就近展示口径与来源，返回时保留时期。

## Journey · 操作路径

**试走路径**　显示团队数，打开图表数据，回到图表检查报告季度。

`Show team counts` → `View exhibit data` → `Return to chart`

After **View exhibit data** look for `48 hybrid teams` · After **Return to chart** look for `48 hybrid`.

## Transfer and evaluation · 迁移与验证

Ask the reader for the number of hybrid teams in Q1, then ask the same question for Q3. A correct response distinguishes 34 out of 80 from a percentage whose denominator is unknown. Weighted surveys need separate observed counts and weighted estimates.

让读者分别回答第一、三季度的混合办公团队数。应能区别第一季度 80 个团队中的 34 个与第三季度缺少分母的占比。加权调查需分列实际观察数和加权估计。

## Control choice and limits · 控件与适用边界

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Keep the quarter, sample and source together in both views. Show counts only when the underlying observations are available. Never infer exact teams from rounded percentages. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/enterprise/mckinsey/DESIGN.md).

两种视图均保留季度、样本和来源。有原始观察数时才显示团队数，不从舍入后的百分比反推。

## Design preservation · 视觉保护

Light oversized headings and expansive photography introduce long editorial arguments.

Pair each exhibit with a numbered reference, method and source. Offer an accessible data view within the article.

**Trade-off** — A standalone slide gallery divorces figures from their assumptions.

## Qualify the exhibit

Pair the numbered exhibit with its sample base. Convert shares to counts without detaching the data from the quarter and report.

Keep quarter, unit and denominator with the chart and table. If the sample base is unknown suppress counts. Return focus to the exhibit number after inspecting data.

**交互取舍**　在第 03 号图表旁按同一季度换算团队数，保留分母与调查口径。

## Verify the sample behind a share · 核对占比样本

1. Q1 and Q2 use one response per team. Compute shares from the observed counts and the total for that quarter. Switching quarter updates the claim’s evidence, source and denominator together.
2. In UX, show verified counts when opening the table for the first time unless the reader already set a preference. Keep the preference when returning to the chart or changing quarter.
3. Q3 has percentages only. Hide the counts, disable the toggle and explain which quarters contain the original sample. Restore the requested view on a supported quarter.
4. Download the current table with its quarter, base, percentages and any visible count column. Return to chart or Escape puts focus back on Exhibit 03 without resetting the period.

### 中文操作规则

1. 第一、二季度每个团队提供一份答卷。按当季实际观察数和总数计算占比。换季度时同步更新论据、来源和分母。
2. 体验版首次打开表格时显示可核实的团队数，已有显隐偏好则沿用。返回图表或切换季度后保持偏好。
3. 第三季度只有百分比。隐藏团队数、禁用切换并指出哪些季度有原始样本。切回支持的季度后恢复原选择。
4. 下载当前表格，包含季度、样本量、百分比和可见的团队数列。返回图表或按 Escape 后聚焦图表 03，保留所选时期。

[Example · 示例实现](../../../examples/gallery/mckinsey.js) · [Browser checks · 浏览器验证](../../../tests/mckinsey.mjs)

## Acceptance

Open the third exhibit's data view and return to its associated claim with the same period selected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mckinsey`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **View exhibit data** and check for **Survey responses**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show team counts**. Look for **48 hybrid teams**.
3. Use **Hide counts** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mckinsey) · [Profile](../../../profiles/enterprise/mckinsey.md) · [All UX specs](../../README.md#enterprise)

[Interaction path](../../../examples/gallery/routes/enterprise.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

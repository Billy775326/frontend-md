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

For survey summaries expose weighted bases separately. Ask how many hybrid teams were actually represented.

## Control choice and limits · 控件与适用边界

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Anchor methodology to the numbered exhibit below the headline. After a period switch, keep the old source only if its coverage still matches.

图表编号关联口径，切时期后核对来源范围。

## Design preservation · 视觉保护

Light oversized headings and expansive photography introduce long editorial arguments.

Pair each exhibit with a numbered reference, method and source. Offer an accessible data view within the article.

**Trade-off** — A standalone slide gallery divorces figures from their assumptions.

## Qualify the exhibit

Pair the numbered exhibit with its sample base. Convert shares to counts without detaching the data from the quarter and report.

Keep quarter, unit and denominator with the chart and table. If the sample base is unknown suppress counts. Return focus to the exhibit number after inspecting data.

**交互取舍**　在第 03 号图表旁按同一季度换算团队数，保留分母与调查口径。

## Acceptance

Open the third exhibit's data view and return to its associated claim with the same period selected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mckinsey`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **View exhibit data** and check for **Survey responses**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show team counts**. Look for **48 hybrid teams**.
3. Use **Hide counts** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mckinsey) · [Profile](../../../profiles/enterprise/mckinsey.md) · [All UX specs](../../README.md#enterprise)

[Interaction path](../../../examples/gallery/routes/enterprise.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

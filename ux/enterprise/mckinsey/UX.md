# McKinsey · Inspect a research exhibit

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md?plain=1#L416) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md?plain=1#L480)

**研究图表核验**　轻量大标题引入报告，编号图表就近展示口径与来源，返回时保留时期。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mckinsey`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **View exhibit data** and check for **Survey responses**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show team counts**. Look for **48 hybrid teams**.
3. Use **Hide counts** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mckinsey) · [Profile](../../../profiles/enterprise/mckinsey.md) · [All UX specs](../../README.md#enterprise)

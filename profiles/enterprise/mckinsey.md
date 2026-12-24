# McKinsey · Inspect a research exhibit

[All profiles](../README.md#enterprise) · [中文选型](../../docs/catalog.zh-CN.md#enterprise) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md)

**研究图表核验** — 轻量大标题引入报告，编号图表就近展示口径与来源，返回时保留时期。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/enterprise/mckinsey/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-mckinsey) · [Run locally · 离线试用](../../examples/gallery/README.md)

An executive needs to verify a percentage in a quarterly report against the sample size.

**Same action · 同一步操作**　`View exhibit data` → `Survey responses`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![McKinsey · DESIGN.md](../../docs/gallery/mckinsey-design.png)](../../docs/gallery/mckinsey-design.png) | [![McKinsey · DESIGN.md + UX.md](../../docs/gallery/mckinsey-design-ux.png)](../../docs/gallery/mckinsey-design-ux.png) |

Pair the numbered exhibit with its sample base. Convert shares to counts without detaching the data from the quarter and report. 在第 03 号图表旁按同一季度换算团队数，保留分母与调查口径。

### Try it · 试一试

**给参与者的任务**　把季度报告中的混合办公比例换成团队数。你依据的样本有多大？

**试走路径**　显示团队数，打开图表数据，回到图表检查报告季度。

`Show team counts` → `View exhibit data` → `Return to chart`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show team counts` → `48 hybrid teams`　·　Undo / 返回　`Hide counts`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L997) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/enterprise.js#L17) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/enterprise.js#L11) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/enterprise.js#L10)

</details>

<!-- gallery:end -->

## Visual evidence

Light oversized headings and expansive photography introduce long editorial arguments.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md?plain=1#L416) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mckinsey/DESIGN.md?plain=1#L480)

## Proposed interaction

Pair each exhibit with a numbered reference, method and source. Offer an accessible data view within the article.

## Trade-off

A standalone slide gallery divorces figures from their assumptions.

## Acceptance case

Open the third exhibit's data view and return to its associated claim with the same period selected.

# Mistral AI · Choose a model deployment path

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md)

**模型部署路径选择** — 日落色负责引入，浅色区说明托管和自部署前提，切换路径时更新准备清单。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/mistral.ai/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-mistral-ai) · [Run locally · 离线试用](../../examples/gallery/README.md)

An infrastructure buyer needs to identify who provisions hardware before choosing a hosting path.

**Same action · 同一步操作**　`Self-managed` → `Local prerequisites`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mistral AI · DESIGN.md](../../docs/gallery/mistral.ai-design.png)](../../docs/gallery/mistral.ai-design.png) | [![Mistral AI · DESIGN.md + UX.md](../../docs/gallery/mistral.ai-design-ux.png)](../../docs/gallery/mistral.ai-design-ux.png) |

Keep the choice of hosting upstream of the checklist. Replace region and access checks with hardware checks as soon as the path changes. 日落色条下先选托管方式，再按路径切换清单，避免沿用另一种部署的准备条件。

### Try it · 试一试

**给参与者的任务**　如果把服务迁回自己的机房，团队要多负责哪些准备工作？交给托管平台后还有哪些选择？

**试走路径**　切换自托管，核对内存和磁盘，再选托管，确认清单改为区域要求。

`Self-managed` → `Review requirements` → `Hosted`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Review requirements` → `Select region`　·　Undo / 返回　`Close checklist`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L109) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L121) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L198) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L108)

</details>

<!-- gallery:end -->

## Visual evidence

Landscape photography and a sunset stripe establish an expressive introduction over warm, light reading surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L501) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L558)

## Proposed interaction

Use the warm section for a choice between hosted access and self-managed deployment. Reveal the relevant prerequisites and one next step.

## Trade-off

Two equally prominent hero buttons leave operational requirements unexplained.

## Acceptance case

Switch from hosted to self-managed. Hosted credentials disappear and local resource requirements precede setup.

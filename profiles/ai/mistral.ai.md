# Mistral AI · Choose a model deployment path

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md)

**模型部署路径选择** — 日落色负责引入，浅色区说明托管和自部署前提，切换路径时更新准备清单。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L109) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L152)

[Task UX.md · 专属规范](../../ux/ai/mistral.ai/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L237)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mistral AI · DESIGN.md](../../docs/gallery/mistral.ai-design.png)](../../docs/gallery/mistral.ai-design.png) | [![Mistral AI · DESIGN.md + UX.md](../../docs/gallery/mistral.ai-design-ux.png)](../../docs/gallery/mistral.ai-design-ux.png) |

**UX.md**　`Review requirements` → `Select region`　·　Undo / 返回　`Close checklist`

Keep the choice of hosting upstream of the checklist. Replace region and access checks with hardware checks as soon as the path changes. 日落色条下先选托管方式，再按路径切换清单，避免沿用另一种部署的准备条件。

**Try · 试一试**　`Self-managed` → `Local prerequisites`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-mistral-ai)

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

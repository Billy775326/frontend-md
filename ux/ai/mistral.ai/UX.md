# Mistral AI · Choose a model deployment path

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L501) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L558)

**给参与者的任务**　如果把服务迁回自己的机房，团队要多负责哪些准备工作？交给托管平台后还有哪些选择？

## 模型部署路径选择 · User decision

An infrastructure buyer needs to identify who provisions hardware before choosing a hosting path.

**体验目标**　日落色负责引入，浅色区说明托管和自部署前提，切换路径时更新准备清单。

## Journey · 操作路径

**试走路径**　切换自托管，核对内存和磁盘，再选托管，确认清单改为区域要求。

`Self-managed` → `Review requirements` → `Hosted`

After **Review requirements** look for `16 GB` · After **Hosted** look for `Select region`.

## Transfer and evaluation · 迁移与验证

Apply the split to managed databases only when responsibility moves. Ask who supplies storage on each path.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Switch the checklist directly below the hosting choice on the pale surface. When setup creates infrastructure, split provisioning into a confirmed step.

切换托管方式只换清单，实际开通资源单独确认。

## Design preservation · 视觉保护

Landscape photography and a sunset stripe establish an expressive introduction over warm, light reading surfaces.

Use the warm section for a choice between hosted access and self-managed deployment. Reveal the relevant prerequisites and one next step.

**Trade-off** — Two equally prominent hero buttons leave operational requirements unexplained.

## Separate hosting paths

Keep the choice of hosting upstream of the checklist. Replace region and access checks with hardware checks as soon as the path changes.

Keep infrastructure details with the selected path. Never carry a hosted credential into self-managed settings. A failed hardware check should identify the unmet resource and leave the hosting choice reversible. Show one checklist at phone width.

**交互取舍**　日落色条下先选托管方式，再按路径切换清单，避免沿用另一种部署的准备条件。

## Acceptance

Switch from hosted to self-managed. Hosted credentials disappear and local resource requirements precede setup.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mistral.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Self-managed** and check for **Local prerequisites**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review requirements**. Look for **Select region**.
3. Use **Close checklist** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mistral-ai) · [Profile](../../../profiles/ai/mistral.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

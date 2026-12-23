# Mistral AI · Choose a model deployment path

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L501) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L558)

**模型部署路径选择**　日落色负责引入，浅色区说明托管和自部署前提，切换路径时更新准备清单。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mistral.ai`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Self-managed** and check for **Local prerequisites**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review requirements**. Look for **Select region**.
3. Use **Close checklist** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mistral-ai) · [Profile](../../../profiles/ai/mistral.ai.md) · [All UX specs](../../README.md#ai)

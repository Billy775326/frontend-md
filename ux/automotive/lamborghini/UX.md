# Lamborghini · Preview exterior finishes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md?plain=1#L158) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md?plain=1#L97)

**给参与者的任务**　在同一角度和光照下看两种涂装。结束对照后车身最终选的是哪一种？

## 车身涂装预览 · User decision

A buyer needs to isolate paint color from lighting or angle changes.

**体验目标**　暗色展台切换涂装时固定光照与视角，色板旁保留名称。

## Journey · 操作路径

**试走路径**　选冰川蓝，打开同角度对照，返回金色检查光照条件。

`Glacier blue` → `Compare paints` → `Solar gold` → `Single car`

After **Compare paints** look for `Fixed lighting`.

## Transfer and evaluation · 迁移与验证

For finish samples compare under one light source. Ask which paint was selected after closing the pair.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Keep named swatches below the car silhouette and hold lighting steady. To review paint under another light, change lighting independently of paint.

色名避开车身，独立切换光照以核对漆面。

## Design preservation · 视觉保护

A near-black stage isolates illuminated body surfaces and contours.

Keep viewing angle and lighting fixed while swapping labeled finishes. Offer a text list alongside swatches.

**Trade-off** — Moving the camera with every color change confounds finish and reflection.

## Lock the comparison camera

Put both finishes under the same studio light for comparison. Leave the selection and camera independent of comparison mode.

Keep camera, exposure and angle consistent across finishes. If a finish render fails, identify the missing paint and keep the previous view labeled. Name swatches for nonvisual selection.

**交互取舍**　在同一机位并排看两种车漆，切换选择不会改变光照或取景。

## Acceptance

Switch between two finishes and back. The original angle, zoom and selected label return.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#lamborghini`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Glacier blue** and check for **Blue selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare paints**. Look for **Fixed lighting**.
3. Use **Single car** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-lamborghini) · [Profile](../../../profiles/automotive/lamborghini.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

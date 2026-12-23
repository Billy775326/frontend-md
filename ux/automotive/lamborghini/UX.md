# Lamborghini · Preview exterior finishes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md?plain=1#L158) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md?plain=1#L97)

**车身涂装预览**　暗色展台切换涂装时固定光照与视角，色板旁保留名称。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#lamborghini`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Glacier blue** and check for **Blue selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare paints**. Look for **Fixed lighting**.
3. Use **Single car** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-lamborghini) · [Profile](../../../profiles/automotive/lamborghini.md) · [All UX specs](../../README.md#automotive)

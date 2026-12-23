# Framer · Preview layout at different widths

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md?plain=1#L340) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md?plain=1#L400)

**页面断点预览**　黑色画板外放宽度控制，可直接输入非预设宽度并核对标尺。

## Design fit

White type and an almost black artboard frame give the specimen visual priority.

Put width handles outside the artboard and pair them with an editable pixel value. Keep the active section centered.

**Trade-off** — Device presets alone miss failures between standard widths.

## Validate the canvas width

Measure the actual specimen against its requested width. Keep the ruler outside the artboard so it does not change the measurement.

Provide an editable pixel value and presets. Reject nonpositive widths alongside the value and keep the last valid canvas. Distinguish a scaled preview from its requested CSS width.

**交互取舍**　把标尺放在画板外，对照 800 像素设计宽度，切到非预设值时更新差额。

## Acceptance

Enter a width between two presets and verify the ruler and actual content width agree.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#framer`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Set 624 px** and check for **624 px · Custom**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare to desktop**. Look for **100% of desktop**.
3. Use **Hide ruler** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-framer) · [Profile](../../../profiles/creative/framer.md) · [All UX specs](../../README.md#creative)

# Figma · Review spatial annotations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md?plain=1#L359) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md?plain=1#L419)

**设计稿批注审阅**　黑白框架突出彩色画布，批注绑定元素，缩放后仍能定位。

## Design fit

Black-and-white framing separates the interface from large irregular pastel regions.

Anchor numbered comments to the selected element. Synchronize a side thread with the canvas marker.

**Trade-off** — Absolute screen coordinates detach feedback when the viewport changes.

## Anchor annotations to layers

Bind resolution to pin 03 on the heading layer. Carry the state into close-up and allow reopening the discussion from the same pin.

Map the pin through canvas transforms. If the layer is deleted, retain the discussion as detached and offer explicit reassignment. Make each pin reachable from a keyboard list.

**交互取舍**　把解决状态绑定到标题图层的 03 号批注，缩放后仍可重开该条讨论。

## Acceptance

Zoom, pan and resize. Selecting the third comment still reveals its intended element.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#figma`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Zoom to pin 3** and check for **200% · Heading**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Resolve pin 03**. Look for **03 ✓**.
3. Use **Reopen pin 03** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-figma) · [Profile](../../../profiles/creative/figma.md) · [All UX specs](../../README.md#creative)

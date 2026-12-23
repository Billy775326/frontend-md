# Meta · Compare device compatibility

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md?plain=1#L431) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md?plain=1#L485)

**硬件兼容性比较**　产品大图下对齐兼容规格，切换代际后解释配件适用性。

## Design fit

Large photographs alternate with white specification tables and feature icons.

Start from a device family and expose compatibility fields in a shared grid. Keep the selected accessory visible.

**Trade-off** — Photography alone cannot establish connector or generation support.

## Avoid incompatible accessories

Place a connector matrix under the product image. Highlight the selected generation while leaving the alternative visible for comparison.

Bind compatibility to device generation and accessory revision. If an adapter is unavailable, keep the device selected and offer alternatives. Never rely on a connector photo alone.

**交互取舍**　在产品图下按代际对齐充电底座接口，换代时高亮当前行并提示所需转接件。

## Acceptance

Switch device generation and confirm affected accessories update with a reason.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#meta`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Generation 2** and check for **Adapter required**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare connectors**. Look for **Studio II · Adapter**.
3. Use **Close matrix** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-meta) · [Profile](../../../profiles/commerce/meta.md) · [All UX specs](../../README.md#commerce)

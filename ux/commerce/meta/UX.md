# Meta · Compare device compatibility

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md?plain=1#L431) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md?plain=1#L485)

**给参与者的任务**　老底座配新一代设备还能直接用吗？把两代接口条件分别说清楚。

## 硬件兼容性比较 · User decision

A customer with an existing dock needs to check a second-generation device before choosing an accessory.

**体验目标**　产品大图下对齐兼容规格，切换代际后解释配件适用性。

## Journey · 操作路径

**试走路径**　对照接口再切第二代，找出转接需求，切回第一代复核。

`Compare connectors` → `Generation 2` → `Generation 1`

After **Generation 2** look for `Adapter required`.

## Transfer and evaluation · 迁移与验证

For camera lenses pair mount and body generation. Ask which combination needs an additional purchase.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep the device generation above accessory rows beneath the hero. Require a model number when generation alone cannot establish compatibility.

先选代际再查配件，代际不足以判定时核对型号。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#meta`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Generation 2** and check for **Adapter required**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare connectors**. Look for **Studio II · Adapter**.
3. Use **Close matrix** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-meta) · [Profile](../../../profiles/commerce/meta.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

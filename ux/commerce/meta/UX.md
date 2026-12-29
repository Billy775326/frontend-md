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

Ask a D10 owner to identify the missing part for Studio II and then name the dock they still own after previewing D20. If they report that their model changed, separate the preview and owned device more clearly. 请持有 D10 的参与者说出二代缺少的配件，预览 D20 后再指出自己持有的底座。若误以为型号已改，应加强预览与自有设备之间的区分。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep the device generation above accessory rows beneath the hero. Require a model number when generation alone cannot establish compatibility. See [dock controls and comparison states](https://github.com/Billy775326/frontend-md/blob/main/ux/commerce/meta/DESIGN.md).

先选代际再查配件，代际不足以判定时核对型号。

## Design preservation · 视觉保护

Large photographs alternate with white specification tables and feature icons.

Start from a device family and expose compatibility fields in a shared grid. Keep the selected accessory visible.

**Trade-off** — Photography alone cannot establish connector or generation support.

## Avoid incompatible accessories

Place a connector matrix under the product image. Highlight the selected generation while leaving the alternative visible for comparison.

Bind compatibility to device generation and accessory revision. If an adapter is unavailable, keep the device selected and offer alternatives. Never rely on a connector photo alone.

**交互取舍**　在产品图下按代际对齐充电底座接口，换代时高亮当前行并提示所需转接件。

## Identify the hardware · 核对硬件

1. Begin with Studio I and D10. Use the underside model label to identify the dock. The generated photograph illustrates the product family only. All models and stock states are fictional.
2. Keep generation and dock revision independent. Recalculate on every generation change or confirmed model edit. Studio I uses contact A like D10. Studio II uses B like D20. The UX matrix shows both generations against the same owned dock and retains its open state across changes.
3. If the label is unreadable, clear earlier fit and stock claims for both generations. Keep the selected glasses. Confirm a readable model to restore the verdict. Cancel or Escape in the picker drops the draft.
4. A D10 needs the separately sold A–B adapter for Studio II. The sample is out of stock. Allow a D20 preview without replacing D10. For Studio I on D20 show the in-stock B–A adapter instead. Do not carry either recommendation into a direct connection.
5. Closing a dialog returns focus to its trigger. Escape dismisses the top dialog first. A subsequent Escape closes the expanded comparison and returns to its button.

### 中文操作规则

1. 初始为一代眼镜和 D10 底座。按底部标签识别型号，生成的照片只示意产品系列。所有型号和库存均为虚构。
2. 设备代际和底座型号分别保存。每次换代或确认型号后重新判定。一代与 D10 使用 A 接口，二代与 D20 使用 B 接口。体验版对照表始终以同一个自有底座比较两代，切换时保留展开状态。
3. 选择标签无法辨认后，撤下两代的旧适配和库存结论，保留眼镜代际。确认可识别型号后恢复判断。选择弹窗内取消或按 Escape 放弃草稿。
4. D10 配二代需要另购 A–B 转接件。示例中该配件缺货，可预览 D20，仍保留原有的 D10。D20 配一代则提示有货的 B–A 转接件。能够直连时撤下转接建议。
5. 关闭弹窗后回焦触发控件。Escape 先关闭最上层弹窗，再次按下才收起展开的对照表并回焦对比按钮。

[Offline photo export · 离线图片导出](../../../scripts/gallery-photos.mjs)

[Example · 示例实现](../../../examples/gallery/meta.js) · [Browser checks · 浏览器验证](../../../tests/meta.mjs)

## Acceptance

Switch device generation and confirm affected accessories update with a reason.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#meta`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Generation 2** and check for **Adapter required**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare connectors**. Look for **Studio II · Adapter**.
3. Use **Close matrix** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-meta) · [Profile](../../../profiles/commerce/meta.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

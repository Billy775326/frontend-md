# Saint Laurent · Inspect garment details

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ysl/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ysl/DESIGN.md?plain=1#L232) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ysl/DESIGN.md?plain=1#L291)

**给参与者的任务**　近看夹克的织纹，再返回整套造型。请指出刚才查看的颜色与尺码。

## 服装细节查看 · User decision

A shopper wants to inspect the fabric of a saved jacket without losing size or finish.

**体验目标**　方正留白让服装图优先，放大控件避开细节，关闭后保留尺码配色。

## Journey · 操作路径

**试走路径**　记住当前造型，进入面料细节，回到外套，核对颜色与尺码后取消记录。

`Remember this look` → `Inspect weave` → `Back to jacket` → `Forget look`

After **Inspect weave** look for `Linen detail` · After **Back to jacket** look for `Look 08 saved`.

## Transfer and evaluation · 迁移与验证

For furniture swatches preserve the selected finish. Ask which configuration the enlarged weave belongs to.

## Control choice and limits · 控件与适用边界

[Temporary dialog · 临时弹窗](../../../patterns/overlays/dialog.md)　Place temporary zoom controls in the image margin. If shoppers compare two fabrics repeatedly, keep both swatches visible outside zoom.

临时放大用留白区，反复比面料时保留两个色样。

## Design preservation · 视觉保护

Small uppercase labels and square framing leave the photographs almost uninterrupted.

Put zoom and material information outside the garment image. Retain the chosen size while examining alternate views.

**Trade-off** — Persistent overlays obscure stitching and texture.

## Return to the selected look

Keep a minimal fitting note below the image. Carry color and size into the fabric inspection without covering the weave.

Preserve style, size and color in a detail view. On zoom failure leave the original image accessible. Close by keyboard or touch and return to the same garment and scroll position.

**交互取舍**　把试穿记录放在照片外，切换织物细节时保留色号和尺码。

## Acceptance

Zoom a detail, switch image and close. Return to the chosen size and color.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ysl`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect weave** and check for **Linen detail**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Remember this look**. Look for **Look 08 saved**.
3. Use **Forget look** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ysl) · [Profile](../../../profiles/commerce/ysl.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

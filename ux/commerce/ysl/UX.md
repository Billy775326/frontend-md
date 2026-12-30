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

Ask which size and finish were saved after inspecting another combination. If the saved and current choices are confused, move their labels closer to the corresponding values. 试看另一套组合后，询问原来保存的颜色与尺码。若当前选择与记录容易混淆，应让各自的标签更贴近对应数值。

## Control choice and limits · 控件与适用边界

[Temporary dialog · 临时弹窗](../../../patterns/overlays/dialog.md)　Place temporary zoom controls in the image margin. If shoppers compare two fabrics repeatedly, keep both swatches visible outside zoom. See [garment, fitting note and zoom states](https://github.com/Billy775326/frontend-md/blob/main/ux/commerce/ysl/DESIGN.md).

临时放大用留白区，反复比面料时保留两个色样。

## Design preservation · 视觉保护

Small uppercase labels and square framing leave the photographs almost uninterrupted.

Put zoom and material information outside the garment image. Retain the chosen size while examining alternate views.

**Trade-off** — Persistent overlays obscure stitching and texture.

## Return to the selected look

Keep a minimal fitting note below the image. Carry color and size into the fabric inspection without covering the weave.

Preserve style, size and color in a detail view. On zoom failure leave the original image accessible. Close by keyboard or touch and return to the same garment and scroll position.

**交互取舍**　把试穿记录放在照片外，切换织物细节时保留色号和尺码。

## Inspect without changing the fitting note · 查看细节与试穿记录

1. Open Look 08 in Espresso, French size 40. Keep color and size when switching between jacket and linen. The main return action restores the previous scroll position and focus. The photographs and sizes are illustrative.
2. In the UX edition remember a snapshot of the chosen pair. Changing a swatch or size updates only the working selection. Restore applies the snapshot without leaving the fabric view. Replace requires an explicit choice naming the new pair. Forget removes the note only.
3. Open the enlarged viewer on the current image. Switching between jacket, weave, seam and button changes the viewer only. Keep the exact finish and size in the caption. All controls must stay outside the photograph.
4. Close or Escape restores the image action and scroll position. Escape in the underlying detail view returns to the jacket. If decoding the enlarged view fails, retain the original and offer another attempt from the same control.

### 中文操作规则

1. 造型 08 初始为深棕色、法码 40。整件与织纹切换时保留颜色与尺码，主返回操作恢复滚动位置和焦点。照片与尺码均为示例。
2. 体验版记录保存当时的组合。换色或换码只更新当前选择。恢复时不离开面料视图。覆盖原记录需要明确选择写有新组合的操作。取消记录只移除保存值。
3. 放大时从当前图片开始。切换整件、织纹、接缝与纽扣只影响放大视图。标题保留准确的颜色与尺码，控件始终位于照片之外。
4. 关闭或按 Escape 恢复放大入口焦点与滚动位置。在下层织纹视图按 Escape 返回整件。放大解码失败时保留原图，并可从同一入口重试。

[Example · 示例实现](../../../examples/gallery/ysl.js) · [Browser checks · 浏览器验证](../../../tests/ysl.mjs)

## Acceptance

Zoom a detail, switch image and close. Return to the chosen size and color.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ysl`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect weave** and check for **Linen detail**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Remember this look**. Look for **Look 08 saved**.
3. Use **Forget look** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ysl) · [Profile](../../../profiles/commerce/ysl.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

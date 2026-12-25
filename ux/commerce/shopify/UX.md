# Shopify · Preview a storefront theme

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md?plain=1#L352) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md?plain=1#L397)

**给参与者的任务**　用另一个主题在手机上检查长商品名。离开后顾客看到哪个主题？

## 店铺主题试装 · User decision

A merchant wants to see a long title on a phone while trying a theme that is still unpublished.

**体验目标**　深色画廊选主题，浅色预览验证真实商品长度，试装不改变线上主题。

## Journey · 操作路径

**试走路径**　试装 Studio，切到手机宽度检查长标题，离开预览核对线上主题。

`Try Studio` → `Preview phone` → `Fit storefront` → `Leave preview`

After **Preview phone** look for `Unpublished draft`.

## Transfer and evaluation · 迁移与验证

For campaign editors name the deployed version alongside drafts. Ask a second person which theme visitors currently see.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Open sample products inside the light theme preview. Moving a trial onto a live shop requires a separately named publish action and target.

浅色预览内试装，正式发布另核对目标店铺。

## Design preservation · 视觉保护

Cinematic dark presentation and light product surfaces offer two distinct viewing contexts.

Separate theme browsing from previewing the merchant's own inventory. Label the live theme and the draft throughout.

**Trade-off** — A gallery thumbnail cannot reveal how long item names will wrap.

## Protect the live theme

Test long product names in a phone-width storefront before publishing. Preserve the live theme label outside the constrained preview.

Preview long names and prices at narrow widths. A failed theme install must leave the published theme unchanged and preserve draft settings. Separate publication from preview controls.

**交互取舍**　用真实长度的商品名检查窄屏换行，切换草稿时线上主题标记始终留在预览外。

## Acceptance

Preview a theme with long titles, leave and verify the live storefront selection has not changed.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#shopify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Try Studio** and check for **Unpublished draft**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview phone**. Look for **Phone · 320 px**.
3. Use **Fit storefront** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-shopify) · [Profile](../../../profiles/commerce/shopify.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

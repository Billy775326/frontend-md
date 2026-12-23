# Shopify · Preview a storefront theme

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md?plain=1#L352) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md?plain=1#L397)

**店铺主题试装**　深色画廊选主题，浅色预览验证真实商品长度，试装不改变线上主题。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#shopify`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Try Studio** and check for **Unpublished draft**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview phone**. Look for **Phone · 320 px**.
3. Use **Fit storefront** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-shopify) · [Profile](../../../profiles/commerce/shopify.md) · [All UX specs](../../README.md#commerce)

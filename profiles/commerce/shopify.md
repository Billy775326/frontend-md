# Shopify · Preview a storefront theme

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md)

**店铺主题试装** — 深色画廊选主题，浅色预览验证真实商品长度，试装不改变线上主题。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L821) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L65)

[UX.md · 体验设计与取舍](../../ux/commerce/shopify/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L72)

A merchant wants to see a long title on a phone while trying a theme that is still unpublished.

**给参与者的任务**　用另一个主题在手机上检查长商品名。离开后顾客看到哪个主题？

**试走路径**　试装 Studio，切到手机宽度检查长标题，离开预览核对线上主题。

Both images follow **Try Studio**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/commerce.js#L49)　`Try Studio` → `Preview phone` → `Fit storefront` → `Leave preview`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Shopify · DESIGN.md](../../docs/gallery/shopify-design.png)](../../docs/gallery/shopify-design.png) | [![Shopify · DESIGN.md + UX.md](../../docs/gallery/shopify-design-ux.png)](../../docs/gallery/shopify-design-ux.png) |

**UX.md**　`Preview phone` → `Phone · 320 px`　·　Undo / 返回　`Fit storefront`

Test long product names in a phone-width storefront before publishing. Preserve the live theme label outside the constrained preview. 用真实长度的商品名检查窄屏换行，切换草稿时线上主题标记始终留在预览外。

**Try · 试一试**　`Try Studio` → `Unpublished draft`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-shopify)

<!-- gallery:end -->

## Visual evidence

Cinematic dark presentation and light product surfaces offer two distinct viewing contexts.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md?plain=1#L352) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/shopify/DESIGN.md?plain=1#L397)

## Proposed interaction

Separate theme browsing from previewing the merchant's own inventory. Label the live theme and the draft throughout.

## Trade-off

A gallery thumbnail cannot reveal how long item names will wrap.

## Acceptance case

Preview a theme with long titles, leave and verify the live storefront selection has not changed.

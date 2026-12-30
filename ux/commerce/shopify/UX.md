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

Ask which theme a customer would see after a draft edit and a failed install. If a merchant mistakes a local preview for a published change, revise the persistent live label and draft heading. 让商家在编辑草稿、安装失败后指出顾客能看到的主题。若误以为预览已经发布，应调整常驻线上标记与草稿标题。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Open sample products inside the light theme preview. Moving a trial onto a live shop requires a separately named publish action and target. See [theme, phone preview and draft states](https://github.com/Billy775326/frontend-md/blob/main/ux/commerce/shopify/DESIGN.md).

浅色预览内试装，正式发布另核对目标店铺。

## Design preservation · 视觉保护

Cinematic dark presentation and light product surfaces offer two distinct viewing contexts.

Separate theme browsing from previewing the merchant's own inventory. Label the live theme and the draft throughout.

**Trade-off** — A gallery thumbnail cannot reveal how long item names will wrap.

## Protect the live theme

Test long product names in a phone-width storefront before publishing. Preserve the live theme label outside the constrained preview.

Preview long names and prices at narrow widths. A failed theme install must leave the published theme unchanged and preserve draft settings. Separate publication from preview controls.

**交互取舍**　用真实长度的商品名检查窄屏换行，切换草稿时线上主题标记始终留在预览外。

## Preview without publishing · 试装与线上状态

1. Keep Canvas as the live reference outside the preview. Try Studio changes the sample storefront only. Preserve the expanded product description across trials. No action publishes a theme or calls a real store.
2. Use the same fictional breakfast set and $79 price in both themes. Phone preview constrains the storefront alone. Report the actual rendered width and line count even if the host is narrower than 320 px. Compare with live retains the viewport and draft.
3. Edit the Studio sample title independently. Limit it to 160 characters and display it as text. Reject whitespace-only titles with the draft in focus. Cancel or Escape discards the uncommitted edit. Saving returns to the Studio preview.
4. Leave preview restores Canvas. A simulated installation failure keeps the original product and the last saved Studio title. Clear the one-time failure setting and let Retry Studio reopen that draft in this session.

### 中文操作规则

1. 线上主题 Canvas 固定标在预览外。试装 Studio 只改变示例店铺，切换时保留已展开的商品说明。任何操作都不会发布主题或访问真实店铺。
2. 两个主题共用虚构早餐套装与 79 美元价格。手机预览只约束店铺内容。即使宿主窄于 320 px，也报告实际渲染宽度和标题行数。对比线上主题时保留预览宽度和草稿。
3. 单独编辑 Studio 示例标题。最多 160 个字符，按纯文本展示。全空白标题不可保存，焦点回到输入框。取消或按 Escape 丢弃未保存的修改。保存后回到 Studio 预览。
4. 离开预览恢复 Canvas。模拟安装失败保留原商品和上次保存的 Studio 标题。清除单次失败选项，重试时在当前会话重新打开已保存草稿。

[Example · 示例实现](../../../examples/gallery/shopify.js) · [Browser checks · 浏览器验证](../../../tests/shopify.mjs)

## Acceptance

Preview a theme with long titles, leave and verify the live storefront selection has not changed.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#shopify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Try Studio** and check for **Unpublished draft**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview phone**. Look for **Phone · 320 px**.
3. Use **Fit storefront** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-shopify) · [Profile](../../../profiles/commerce/shopify.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

# Storybook · Inspect component states

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L533) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/storybook/DESIGN.md?plain=1#L591)

**组件状态审阅**　浅色目录与独立画布并排，分享链接保留组件变体和视口。

## Design fit

The dark introduction gives way to a bright catalog with thin separators and documentation navigation.

Keep the story tree beside an isolated canvas. Encode the selected variant and viewport in its shareable link.

**Trade-off** — A gallery of static thumbnails cannot expose focus and error transitions.

## Preserve reproducible links

Change the canvas width independently of upload state. Encode both in the share query, including when reproducing the error.

Read variant and width from the same location. Explain unsupported variants before using defaults. At narrow widths constrain scrolling to the component canvas and leave controls outside it.

**交互取舍**　画布宽度独立于上传状态，切换变体后分享链接同时携带状态和宽度。

## Acceptance

Open a copied link in a fresh window and verify the same variant, width and interactive state.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#storybook`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Error variant** and check for **Retry upload**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use 640 px canvas**. Look for **w=640**.
3. Use **Use 360 px canvas** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-storybook) · [Profile](../../../profiles/developer-tools/storybook.md) · [All UX specs](../../README.md#developer-tools)

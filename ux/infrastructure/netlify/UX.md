# Netlify · Review a site preview

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L556)

**站点预览验收**　白色预览区固定构建版本，出现新构建也不替换正在验收的页面。

## Design fit

Large rounded white stages frame content, with cyan reserved for the strongest action.

Show a preview and its build status together. Open the selected preview in a separate tab with its version visible.

**Trade-off** — A global latest link can replace the build under review.

## Bind review notes to builds

Record review notes against build 41. A newer build may announce readiness but must never inherit a draft for the older preview.

If a preview expires preserve unsent notes with its build ID. Ask for explicit navigation to a replacement and reset the review status for the new build.

**交互取舍**　验收意见绑定固定的构建 41，新构建就绪时不迁移草稿。

## Acceptance

Finish a newer build while reviewing an older one. The active preview remains pinned.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#netlify`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Finish newer build** and check for **Build 42 ready**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Annotate build 41**. Look for **Review for #41**.
3. Use **Hide review note** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-netlify) · [Profile](../../../profiles/infrastructure/netlify.md) · [All UX specs](../../README.md#infrastructure)

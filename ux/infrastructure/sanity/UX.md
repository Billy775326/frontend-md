# Sanity · Preview editorial changes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L210) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L98)

**内容发布前预览**　深色面板标注预览修订，迟到响应不得覆盖新内容。

## Design fit

A structured near-black working surface leaves room for visually independent content.

Pair editable fields with a preview. Mark the revision rendered in the preview and indicate pending changes.

**Trade-off** — An unlabeled live preview can make unsaved edits appear published.

## Ignore stale previews

Expose request order alongside the preview revision. When a stale response arrives, record the discard and retain the newer article.

Match responses to draft revisions. If the newest request fails, label the last successful preview with its revision and keep editing available. A late response cannot clear a newer error.

**交互取舍**　用请求记录核对返回顺序，迟到的旧预览标记为已丢弃，正文仍绑定新修订。

## Acceptance

Delay preview rendering and type twice. An older response cannot replace the newest revision.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sanity`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Receive late preview** and check for **Older response ignored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace requests**. Look for **v18 → displayed**.
3. Use **Close trace** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sanity) · [Profile](../../../profiles/infrastructure/sanity.md) · [All UX specs](../../README.md#infrastructure)

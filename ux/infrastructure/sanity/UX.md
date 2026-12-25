# Sanity · Preview editorial changes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L210) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L98)

**给参与者的任务**　早先的预览比新预览更晚返回。编辑现在应审阅哪一版，依据是什么？

## 内容发布前预览 · User decision

An editor waiting for two previews needs to know which revision is safe to review.

**体验目标**　深色面板标注预览修订，迟到响应不得覆盖新内容。

## Journey · 操作路径

**试走路径**　模拟旧预览迟到，查看请求记录，重放并确认新版标题不回退。

`Receive late preview` → `Trace requests` → `Replay`

After **Trace requests** look for `v18 → displayed`.

## Transfer and evaluation · 迁移与验证

In collaborative editing compare version tokens before paint. Ask for the version shown after the final network response.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Keep the revision badge on the preview side of the dark editor. If the preview lags, retain its own revision until the new render arrives.

预览标明实际渲染版本，迟到响应不能冒充新稿。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sanity`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Receive late preview** and check for **Older response ignored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace requests**. Look for **v18 → displayed**.
3. Use **Close trace** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sanity) · [Profile](../../../profiles/infrastructure/sanity.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

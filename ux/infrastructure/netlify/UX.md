# Netlify · Review a site preview

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L556)

**给参与者的任务**　正在给预览提意见时新构建完成了。你刚写的批注会交给哪一版？

## 站点预览验收 · User decision

A reviewer writing feedback must keep the preview attached to the build originally inspected.

**体验目标**　白色预览区固定构建版本，出现新构建也不替换正在验收的页面。

## Journey · 操作路径

**试走路径**　先在 41 上写批注，再让 42 完成，确认原预览和批注归属后重放。

`Annotate build 41` → `Finish newer build` → `Replay build`

After **Finish newer build** look for `Review for #41`.

## Transfer and evaluation · 迁移与验证

For document proofs pin comments to the reviewed revision. Ask which version the editor will receive them on.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the build identifier beside the white preview. A newer build can offer a switch, but its review must start with its own evidence.

预览锁定构建，新版本可切换且须独立验收。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#netlify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Finish newer build** and check for **Build 42 ready**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Annotate build 41**. Look for **Review for #41**.
3. Use **Hide review note** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-netlify) · [Profile](../../../profiles/infrastructure/netlify.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

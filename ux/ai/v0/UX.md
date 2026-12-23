# v0 · Iterate on a generated screen

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md?plain=1#L465) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md?plain=1#L527)

**生成页面迭代**　白色分栏并列需求和预览，生成失败保留已完成版本，恢复旧稿无需覆盖新稿。

## Design fit

A single prompt and fine-edged white panels give the draft and its output separate frames.

Keep a preview beside the request. Give each generation its own revision and let a user restore one without losing later drafts.

**Trade-off** — Overwriting the preview on every submission removes the basis for comparison.

## Recover a working build

Preview the restore target beside the working build. A failed build stays in history and previewing v1 never overwrites v2.

Keep the last successful preview interactive during generation. Surface a failed revision with its own retry. Restore by creating a new revision so subsequent work remains recoverable. Identify the active version even when the two previews stack.

**交互取舍**　恢复前并排看目标版本和当前可用版本。失败构建留在历史里，预览不改工作版本。

## Acceptance

Submit two revisions, fail a third and restore the first. The second remains available.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#v0`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Restore v1** and check for **v1 restored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare with v1**. Look for **Restore target**.
3. Use **Close comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-v0) · [Profile](../../../profiles/ai/v0.md) · [All UX specs](../../README.md#ai)

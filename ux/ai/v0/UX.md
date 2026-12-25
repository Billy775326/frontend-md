# v0 · Iterate on a generated screen

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md?plain=1#L465) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md?plain=1#L527)

**给参与者的任务**　最新生成失败，客户想先看旧版再回到最近的可用版本。还有哪些工作可以找回？

## 生成页面迭代 · User decision

A product owner needs to recover an earlier working preview without treating a failed build as the current version.

**体验目标**　白色分栏并列需求和预览，生成失败保留已完成版本，恢复旧稿无需覆盖新稿。

## Journey · 操作路径

**试走路径**　比较可用版本，恢复 v1，切回 v2，确认失败的 v3 仍有记录。

`Compare with v1` → `Restore v1` → `Return to v2`

After **Restore v1** look for `v1 restored` · After **Return to v2** look for `v2`.

## Transfer and evaluation · 迁移与验证

For site revisions distinguish draft recovery from publication. Ask which version a visitor would see and record any assumed deployment.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Keep the last working preview beside the prompt. When a draft becomes collaborative, open the revision as a copy before offering a restore.

生成失败仍能查看上版。多人改稿先还原到副本。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#v0`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Restore v1** and check for **v1 restored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare with v1**. Look for **Restore target**.
3. Use **Close comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-v0) · [Profile](../../../profiles/ai/v0.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

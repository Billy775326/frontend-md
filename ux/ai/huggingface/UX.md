# Hugging Face · Select a model repository

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L678) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L738)

**给参与者的任务**　同事只说要 atlas。把 field 维护的那一版交给他，他能否准确复现你的选择？

## 模型仓库选型 · User decision

An ML engineer needs a reproducible import for one of two identically named classification models.

**体验目标**　等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。

## Journey · 操作路径

**试走路径**　预览导入，切换到 field 所有者，核对修订，再切回原仓库。

`Preview pinned import` → `field/atlas` → `studio/atlas`

After **field/atlas** look for `b22` · After **studio/atlas** look for `a19`.

## Transfer and evaluation · 迁移与验证

Pin a package registry entry to namespace and digest. A correct model name with the wrong owner still fails the handoff.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Put copy beside the monospace owner, repository and revision. When the destination follows a moving branch, label that choice separately from the pinned reference.

复制时带命名空间与修订号，跟随分支另选。

## Design preservation · 视觉保护

Monospaced repository names, compact gray hierarchy and strong black controls favor precise scanning.

Keep namespace, license, task and revision visible together. Pin the revision beside the copy action.

**Trade-off** — Logo-led cards obscure differences between similarly named forks.

## Protect against stale revisions

Disambiguate identical model slugs with a revision-pinned import preview. Refresh owner, revision and license as a unit.

Name the owner in the accessible option label. When revision lookup fails, disable copying for that selection and explain how to retry. Wrap long names at delimiters without altering the value copied.

**交互取舍**　导入预览把所有者和版本绑定，切换同名模型时一起更新许可和引用。

## Acceptance

Choose two repositories with the same short name and verify the copied reference includes the correct owner and revision.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#huggingface`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **field/atlas** and check for **field/atlas@b22**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview pinned import**. Look for **revision="a19"**.
3. Use **Close import** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-huggingface) · [Profile](../../../profiles/ai/huggingface.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

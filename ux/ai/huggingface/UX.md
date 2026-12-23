# Hugging Face · Select a model repository

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L678) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L738)

**模型仓库选型**　等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#huggingface`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **field/atlas** and check for **field/atlas@b22**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview pinned import**. Look for **revision="a19"**.
3. Use **Close import** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-huggingface) · [Profile](../../../profiles/ai/huggingface.md) · [All UX specs](../../README.md#ai)

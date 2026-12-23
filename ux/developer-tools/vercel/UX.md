# Vercel · Compare preview deployments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L489) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L579)

**预览环境比对**　黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。

## Design fit

A monochrome structure gives strong hierarchy to environment labels with limited gradient emphasis.

Keep branch, commit and destination beside each preview link. Isolate promotion behind a target review.

**Trade-off** — Identical preview and promotion buttons invite mistakes between environments.

## Keep environments separate

Compare preview and production identifiers before requesting promotion. Keep the live target explicit even while inspecting a previous build.

Show source and destination before any promotion. If the production commit advances, invalidate the review and compare again. Do not truncate away the distinguishing commit suffix.

**交互取舍**　对照环境和提交号，检查历史预览时保留生产目标，查看不会触发上线。

## Acceptance

Select an older preview and verify its own commit and destination appear before promotion.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vercel`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Inspect previous** and check for **Commit 71cb**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare environments**. Look for **Live · a15d**.
3. Use **Close environment diff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vercel) · [Profile](../../../profiles/developer-tools/vercel.md) · [All UX specs](../../README.md#developer-tools)

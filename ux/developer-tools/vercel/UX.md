# Vercel · Compare preview deployments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L489) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L579)

**给参与者的任务**　想核对上一个导航修复，又不能影响访客。此刻访客看到的提交和你查看的是同一个吗？

## 预览环境比对 · User decision

A deployer needs to inspect a prior preview without changing the live commit.

**体验目标**　黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。

## Journey · 操作路径

**试走路径**　打开之前的构建并核对环境差异，退出预览后确认线上提交未变。

`Inspect previous` → `Compare environments` → `Close environment diff` → `Close preview`

After **Compare environments** look for `Live · a15d`.

## Transfer and evaluation · 迁移与验证

For staged content separate a preview link from publication. Record any mistaken report that the live commit changed.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep promotion outside the black-and-white preview link. Reconfirm the destination when the selected build changes before launch.

预览独立于上线，切换构建后重新确认目标环境。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vercel`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect previous** and check for **Commit 71cb**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare environments**. Look for **Live · a15d**.
3. Use **Close environment diff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vercel) · [Profile](../../../profiles/developer-tools/vercel.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

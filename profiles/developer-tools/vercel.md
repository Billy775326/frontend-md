# Vercel · Compare preview deployments

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md)

**预览环境比对** — 黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/vercel/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-vercel) · [Run locally · 离线试用](../../examples/gallery/README.md)

A deployer needs to inspect a prior preview without changing the live commit.

**Same action · 同一步操作**　`Inspect previous` → `Commit 71cb`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Vercel · DESIGN.md](../../docs/gallery/vercel-design.png)](../../docs/gallery/vercel-design.png) | [![Vercel · DESIGN.md + UX.md](../../docs/gallery/vercel-design-ux.png)](../../docs/gallery/vercel-design-ux.png) |

Compare preview and production identifiers before requesting promotion. Keep the live target explicit even while inspecting a previous build. 对照环境和提交号，检查历史预览时保留生产目标，查看不会触发上线。

### Try it · 试一试

**给参与者的任务**　想核对上一个导航修复，又不能影响访客。此刻访客看到的提交和你查看的是同一个吗？

**试走路径**　打开之前的构建并核对环境差异，退出预览后确认线上提交未变。

`Inspect previous` → `Compare environments` → `Close environment diff` → `Close preview`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare environments` → `Live · a15d`　·　Undo / 返回　`Close environment diff`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L317) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L192) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L245) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L159)

</details>

<!-- gallery:end -->

## Visual evidence

A monochrome structure gives strong hierarchy to environment labels with limited gradient emphasis.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L489) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L579)

## Proposed interaction

Keep branch, commit and destination beside each preview link. Isolate promotion behind a target review.

## Trade-off

Identical preview and promotion buttons invite mistakes between environments.

## Acceptance case

Select an older preview and verify its own commit and destination appear before promotion.

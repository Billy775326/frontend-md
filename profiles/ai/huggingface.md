# Hugging Face · Select a model repository

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md)

**模型仓库选型** — 等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L69) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L53)

[UX.md · 体验设计与取舍](../../ux/ai/huggingface/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L102)

An ML engineer needs a reproducible import for one of two identically named classification models.

**给参与者的任务**　同事只说要 atlas。把 field 维护的那一版交给他，他能否准确复现你的选择？

**试走路径**　预览导入，切换到 field 所有者，核对修订，再切回原仓库。

Both images follow **field/atlas**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L57)　`Preview pinned import` → `field/atlas` → `studio/atlas`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Hugging Face · DESIGN.md](../../docs/gallery/huggingface-design.png)](../../docs/gallery/huggingface-design.png) | [![Hugging Face · DESIGN.md + UX.md](../../docs/gallery/huggingface-design-ux.png)](../../docs/gallery/huggingface-design-ux.png) |

**UX.md**　`Preview pinned import` → `revision="a19"`　·　Undo / 返回　`Close import`

Disambiguate identical model slugs with a revision-pinned import preview. Refresh owner, revision and license as a unit. 导入预览把所有者和版本绑定，切换同名模型时一起更新许可和引用。

**Try · 试一试**　`field/atlas` → `field/atlas@b22`

[UX.md · 01. Information architecture](../../UX.md#01-information-architecture) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-huggingface)

<!-- gallery:end -->

## Visual evidence

Monospaced repository names, compact gray hierarchy and strong black controls favor precise scanning.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L678) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L738)

## Proposed interaction

Keep namespace, license, task and revision visible together. Pin the revision beside the copy action.

## Trade-off

Logo-led cards obscure differences between similarly named forks.

## Acceptance case

Choose two repositories with the same short name and verify the copied reference includes the correct owner and revision.

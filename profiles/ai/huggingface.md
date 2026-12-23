# Hugging Face · Select a model repository

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md)

**模型仓库选型** — 等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L69) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L84)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Hugging Face · DESIGN.md](../../docs/gallery/huggingface-design.png)](../../docs/gallery/huggingface-design.png) | [![Hugging Face · DESIGN.md + UX.md](../../docs/gallery/huggingface-design-ux.png)](../../docs/gallery/huggingface-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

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

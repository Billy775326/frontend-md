# Hugging Face · Select a model repository

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md)

**模型仓库选型** — 等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Same short name, no owner · 同名模型未显示归属

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Hugging Face · Same short name, no owner](../../docs/gallery/huggingface-before.png) | ![Hugging Face · field/atlas](../../docs/gallery/huggingface-ui.png) | ![Hugging Face · field/atlas@b22](../../docs/gallery/huggingface-ux.png) |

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

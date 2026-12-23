# Perplexity · Check answer citations

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md)

**回答引用核验** — 细分隔线让正文优先，逐条主张绑定来源，收起证据后聚焦原引用。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — References lack claim anchors · 文末来源没有主张锚点

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Perplexity · References lack claim anchors](../../docs/gallery/perplexity-before.png) | ![Perplexity · (2) Leaf pigments](../../docs/gallery/perplexity-ui.png) | ![Perplexity · Source 02](../../docs/gallery/perplexity-ux.png) |

**Try · 试一试**　`[2] Leaf pigments` → `Source 02`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-perplexity)

<!-- gallery:end -->

## Visual evidence

Teal-black text, subtle translucent dividers and a quiet rail keep the answer in the foreground.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md?plain=1#L574) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md?plain=1#L638)

## Proposed interaction

Tie each claim to a numbered source. Open evidence alongside the passage or in a returnable sheet on phones.

## Trade-off

A bibliography alone forces readers to reconstruct which source supports a claim.

## Acceptance case

Open the second source of a claim and close it. Focus returns to that exact citation.

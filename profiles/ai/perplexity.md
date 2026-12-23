# Perplexity · Check answer citations

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md)

**回答引用核验** — 细分隔线让正文优先，逐条主张绑定来源，收起证据后聚焦原引用。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L141) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L202)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Perplexity · DESIGN.md](../../docs/gallery/perplexity-design.png)](../../docs/gallery/perplexity-design.png) | [![Perplexity · DESIGN.md + UX.md](../../docs/gallery/perplexity-design-ux.png)](../../docs/gallery/perplexity-design-ux.png) |

Change the text size and keep the passage in view while checking references. 切换阅读字号，在正文旁查阅资料，保留阅读位置。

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

# Perplexity · Check answer citations

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md)

**回答引用核验** — 细分隔线让正文优先，逐条主张绑定来源，收起证据后聚焦原引用。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/perplexity/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-perplexity) · [Run locally · 离线试用](../../examples/gallery/README.md)

A student writing about leaf color needs to distinguish the claim about light from the claim about pigments.

**Same action · 同一步操作**　`[2] Leaf pigments` → `Source 02`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Perplexity · DESIGN.md](../../docs/gallery/perplexity-design.png)](../../docs/gallery/perplexity-design.png) | [![Perplexity · DESIGN.md + UX.md](../../docs/gallery/perplexity-design-ux.png)](../../docs/gallery/perplexity-design-ux.png) |

Attach each source to the exact clause it supports. Highlight that clause when evidence opens, and return focus to the citation when dismissed. 让两条主张各自带出处，展开后标记对应语句，关闭来源时焦点回到原引用。

### Try it · 试一试

**给参与者的任务**　叶子变黄的解释来自哪份材料？请把支持色素变化的依据与日照变化的依据分开。

**试走路径**　打开第二条证据，再核对第一条，收起后回到色素引用。

`[2] Leaf pigments` → `[1] Daylight` → `Return to daylight` → `Return to citation`

**Reset for a separate trial · 重置后另试**

**UX.md**　`[1] Daylight` → `Source 01`　·　Undo / 返回　`Return to daylight`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 02. Navigation](../../UX.md#02-navigation)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L141) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L171) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L259) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L155)

</details>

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

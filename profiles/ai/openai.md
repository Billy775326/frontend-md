# OpenAI · Browse a publication archive

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md)

**研究发布归档** — 大图突出重点发布，其余按日期归档，从文章返回时恢复年份与筛选。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L125) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L177)

[Task UX.md · 专属规范](../../ux/ai/openai/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L266)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![OpenAI · DESIGN.md](../../docs/gallery/openai-design.png)](../../docs/gallery/openai-design.png) | [![OpenAI · DESIGN.md + UX.md](../../docs/gallery/openai-design-ux.png)](../../docs/gallery/openai-design-ux.png) |

**UX.md**　`Read Water and cities` → `How small districts share a river`　·　Undo / 返回　`Back to archive`

Let the feature open in reading order without losing the archive query. Returning from the report should restore year and format. 在归档页打开报告摘要，返回时保留年份和格式筛选。

**Try · 试一试**　`Reports only` → `1 report`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-openai)

<!-- gallery:end -->

## Visual evidence

Large imagery punctuates monochrome editorial pages. Pale utility surfaces keep secondary choices quiet.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md?plain=1#L312) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md?plain=1#L373)

## Proposed interaction

Feature one release, then offer a dated index filtered by subject and content type. Keep the active year when returning from an article.

## Trade-off

An image-only masonry layout makes chronological lookup slow.

## Acceptance case

Find an older report with two filters and navigate back. The same year, filters and article link are restored.

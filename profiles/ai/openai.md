# OpenAI · Browse a publication archive

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md)

**研究发布归档** — 大图突出重点发布，其余按日期归档，从文章返回时恢复年份与筛选。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/openai/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-openai) · [Run locally · 离线试用](../../examples/gallery/README.md)

A returning policy reader wants to open a water report without losing the year and format they used to find it.

**Same action · 同一步操作**　`Reports only` → `1 report`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![OpenAI · DESIGN.md](../../docs/gallery/openai-design.png)](../../docs/gallery/openai-design.png) | [![OpenAI · DESIGN.md + UX.md](../../docs/gallery/openai-design-ux.png)](../../docs/gallery/openai-design-ux.png) |

Let the feature open in reading order without losing the archive query. Returning from the report should restore year and format. 在归档页打开报告摘要，返回时保留年份和格式筛选。

### Try it · 试一试

**给参与者的任务**　从去年的报告中找一篇水资源文章，读完回到同一批报告。你还需要重新找年份吗？

**试走路径**　只看报告，阅读水资源文章，回到档案核对年份和条数，再取消筛选。

`Reports only` → `Read Water and cities` → `Back to archive` → `All formats`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Read Water and cities` → `How small districts share a river`　·　Undo / 返回　`Back to archive`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 02. Navigation](../../UX.md#02-navigation)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L125) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L146) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L227) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L132)

</details>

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

# OpenAI · Browse a publication archive

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md?plain=1#L312) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md?plain=1#L373)

**给参与者的任务**　从去年的报告中找一篇水资源文章，读完回到同一批报告。你还需要重新找年份吗？

## 研究发布归档 · User decision

A returning policy reader wants to open a water report without losing the year and format they used to find it.

**体验目标**　大图突出重点发布，其余按日期归档，从文章返回时恢复年份与筛选。

## Journey · 操作路径

**试走路径**　只看报告，阅读水资源文章，回到档案核对年份和条数，再取消筛选。

`Reports only` → `Read Water and cities` → `Back to archive` → `All formats`

After **Read Water and cities** look for `How small districts` · After **Back to archive** look for `1 report`.

## Transfer and evaluation · 迁移与验证

For a conference archive preserve the session track as well as year. Count repeated filtering on return.

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Return from the feature image to its archive year and active filters. A permanent citation needs a dated article link independent of that browsing state.

浏览返回原年份与筛选，引用使用文章固定链接。

## Design preservation · 视觉保护

Large imagery punctuates monochrome editorial pages. Pale utility surfaces keep secondary choices quiet.

Feature one release, then offer a dated index filtered by subject and content type. Keep the active year when returning from an article.

**Trade-off** — An image-only masonry layout makes chronological lookup slow.

## Return to the archive

Let the feature open in reading order without losing the archive query. Returning from the report should restore year and format.

Save the year, format and story key before opening a report. On return, focus the original headline. If the archive changed, show the nearest available date and keep a clear-filter action in reach.

**交互取舍**　在归档页打开报告摘要，返回时保留年份和格式筛选。

## Acceptance

Find an older report with two filters and navigate back. The same year, filters and article link are restored.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#openai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reports only** and check for **1 report**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Read Water and cities**. Look for **How small districts share a river**.
3. Use **Back to archive** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-openai) · [Profile](../../../profiles/ai/openai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

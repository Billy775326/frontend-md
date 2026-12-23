# OpenAI · Browse a publication archive

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md?plain=1#L312) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md?plain=1#L373)

**研究发布归档**　大图突出重点发布，其余按日期归档，从文章返回时恢复年份与筛选。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#openai`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Reports only** and check for **1 report**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Read Water and cities**. Look for **How small districts share a river**.
3. Use **Back to archive** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-openai) · [Profile](../../../profiles/ai/openai.md) · [All UX specs](../../README.md#ai)

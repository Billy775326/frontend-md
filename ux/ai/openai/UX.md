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

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Return from the feature image to its archive year and active filters. A permanent citation needs a dated article link independent of that browsing state. See the [archive control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/openai/DESIGN.md).

浏览返回原年份与筛选。正式项目需为引用提供固定链接，本地示例只保留本次浏览状态。

## Design preservation · 视觉保护

Large imagery punctuates monochrome editorial pages. Pale utility surfaces keep secondary choices quiet.

Feature one release, then offer a dated index filtered by subject and content type. Keep the active year when returning from an article.

**Trade-off** — An image-only masonry layout makes chronological lookup slow.

## Return to the archive

Let the feature open in reading order without losing the archive query. Returning from the report should restore year and format.

Save the year, format and story key before opening a report. On return, focus the original headline. If the archive changed, show the nearest available date and keep a clear-filter action in reach.

**交互取舍**　在归档页打开报告摘要，返回时保留年份和格式筛选。

## Reading and recovery · 阅读与恢复

1. Both editions offer the same dated publications, year and format controls, full texts and expandable notes. Keep newest first. Treat each story as one keyboard stop, including its picture and headline.
2. In the enhanced edition, intersect topic, year and format. If a topic has essays but no reports, offer **Include essays**. Keep the year and topic selected.
3. Capture the publication ID, its position and the visible offset before opening. Show the origin above the article. On return or Escape, rebuild results by ID and focus the read action. Clamp its position to the new viewport after resize. The standalone enhanced page also supports browser Back and Forward. In the gallery use the article controls so the gallery can manage template navigation.
4. Keep saved publications across years for this visit. Entering the reading list suspends the archive filters. Removing the current story keeps it open. On return select the closest publication date, resolving ties in favor of the newer one. If the list is empty, focus **Browse the archive**. Returning to results restores all filters. Reloading starts a new visit.

1. 两版提供相同的年份、格式、文章全文和可展开的附录，按日期倒序排列。封面、标题和阅读入口共用一个键盘停靠点。
2. 体验版将主题与年份、格式取交集。只有随笔时允许放宽格式，保留年份和主题。
3. 打开前记录文章标识、序号及入口在视口中的位置。返回或按 Esc 时先按标识找回入口，再恢复焦点。重排后将入口限制在可见范围内。独立体验页还支持浏览器前进和后退。图库内使用文章返回控件，浏览器历史留给模板导航。
4. 清单跨年份保存，进入清单时暂时搁置原筛选。移除收藏后可以继续阅读，返回时定位到日期最接近的文章，等距时优先较新一篇。清单为空则聚焦返回档案的操作。回到原结果时恢复筛选。刷新页面后开启新的浏览会话。

## Acceptance

Find an older report with two filters and navigate back. The same year, filters and article link are restored.

Open **2024 → Reports only → Water**. Read **A place for rain**, save it, expand the appendix and resize to a phone before returning. Verify the same report is focused. Then filter **2025 → Climate** while still viewing reports. Include essays and verify **Seasonal signals** is available without changing year or topic. See [browser checks](../../../tests/openai.mjs).

按 2024 年、仅报告、水资源筛选。打开并收藏《A place for rain》，展开附录，切到手机宽度后返回，检查焦点仍在该篇。保持仅报告，切到 2025 年气候主题，放宽格式后应显示《Seasonal signals》，年份与主题保持不变。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#openai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reports only** and check for **1 report**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Read Water and cities**. Look for **How small districts share a river**.
3. Use **Back to archive** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-openai) · [Profile](../../../profiles/ai/openai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

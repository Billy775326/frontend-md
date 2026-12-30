# The Verge · Scan a technology news feed

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md?plain=1#L201) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md?plain=1#L99)

**给参与者的任务**　收藏上午九点十八分的旧闻。头条更换后，怎样确定收藏没有被新头条替代？

## 科技资讯速览 · User decision

A reader saving a morning story wants to find it after the lead changes.

**体验目标**　粗重标题突出头条，时间流紧凑排列，头条更新不打断旧文返回。

## Journey · 操作路径

**试走路径**　收藏九点十八分文章，刷新头条，找回收藏并还原旧版头条。

`Save 09:18 story` → `Refresh lead` → `Older lead`

After **Refresh lead** look for `Saved · 09:18`.

## Transfer and evaluation · 迁移与验证

Ask readers to find the pocket computer after a promotion and a demotion. Record wrong articles opened and repeated scrolling. If people miss the saved title on narrow screens, test a shorter list with the same publication time.

让读者在文章升为头条又回到时间流后找回掌上电脑报道，记录误开次数和重复滚动。若窄屏上经常忽略收藏标题，测试仍保留发布时间的精简列表。

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　A digest can change rank without changing story identity. Follow its ID across placements. When a story leaves the issue, keep a removable entry only for readers who saved it. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/theverge/DESIGN.md).

按文章 ID 跨位置返回。移出版次的文章只在已收藏时保留可移除的条目。

## Design preservation · 视觉保护

Heavy display lettering and an almost black canvas make headline scale a strong signal.

Separate the lead story from a compact chronological stream with explicit times and read state.

**Trade-off** — Applying headline scale to every item erases editorial hierarchy.

## Keep the reading list stable

Save by story ID and show the original time. Follow the story between the stream and the cover when the lead changes.

Anchor the current item by article ID when the lead changes. If a saved story becomes unavailable, retain its title and offer removal. A direct refresh keeps focus on its control. Closing a reader follows the article even when it becomes the new headline.

**交互取舍**　按文章 ID 收藏并显示原发布时间，切换头条后跟随文章在时间流和封面之间的位置变化。

## Change editions while reading · 阅读中切换版次

1. Opening a headline marks that story read. In the reader, queue an edition change or cancel it without replacing the open text. Back to feed and Escape apply only a pending change.
2. Return focus to the same story ID even if it moved to the cover. Direct edition changes keep focus on the edition control. Keep the remaining stream in publication order.
3. Save stories independently. A reading-list title locates its current headline. Removing a save keeps the read state and every other save. The demonstration keeps these choices for the current session.
4. When the 08:35 feature leaves the edition, remove its link, preserve its saved title and offer removal. Return to that removal action if saved, otherwise announce the missing item at the edition control. Restoring the old edition must respect any removal.

### 中文操作规则

1. 打开标题将该文记为已读。阅读中可以预约换版或取消，正文保持不动。返回和 Escape 仅在存在待生效操作时换版。
2. 按文章 ID 恢复焦点，文章升为头条也能定位。直接换版时焦点留在版次按钮，其余文章保持发布时间顺序。
3. 多篇收藏彼此独立。选择收藏标题定位到文章当前位置。取消收藏保留已读状态和其他收藏。示例仅在当前会话保留选择。
4. 08:35 的文章移出版次后移除链接，已收藏时保留标题并提供移除。返回时优先聚焦该移除按钮，未收藏则在换版控件处告知缺失。还原旧版次时不恢复已删除的收藏。

[Example · 示例实现](../../../examples/gallery/theverge.js) · [Browser checks · 浏览器验证](../../../tests/theverge.mjs)

## Acceptance

Return from an older item after the lead story changes. Restore the same feed entry.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#theverge`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Refresh lead** and check for **New lead**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Save 09:18 story**. Look for **Saved · 09:18**.
3. Use **Remove saved story** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-theverge) · [Profile](../../../profiles/media/theverge.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

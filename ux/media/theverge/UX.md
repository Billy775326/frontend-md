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

For a daily digest use story IDs independent of rank. Ask whether the saved story became the new headline.

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Keep the compact feed item as the return anchor when the lead story changes. If it becomes the lead, follow the article ID across both placements.

头条更新后按文章返回，原条目升为头条也能定位。

## Design preservation · 视觉保护

Heavy display lettering and an almost black canvas make headline scale a strong signal.

Separate the lead story from a compact chronological stream with explicit times and read state.

**Trade-off** — Applying headline scale to every item erases editorial hierarchy.

## Keep the reading list stable

Pin a story by its publication time in the reading list. Keep it reachable even as the large cover headline changes.

Anchor the current item by article ID when the lead changes. If a saved story becomes unavailable, retain its title and offer removal. Never move keyboard focus to the refreshed headline.

**交互取舍**　把时间流中正在看的文章加入稍后阅读，头条更新时保留原标题与时间。

## Acceptance

Return from an older item after the lead story changes. Restore the same feed entry.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#theverge`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Refresh lead** and check for **New lead**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Save 09:18 story**. Look for **Saved · 09:18**.
3. Use **Remove saved story** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-theverge) · [Profile](../../../profiles/media/theverge.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)

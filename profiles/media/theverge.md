# The Verge · Scan a technology news feed

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md)

**科技资讯速览** — 粗重标题突出头条，时间流紧凑排列，头条更新不打断旧文返回。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/theverge/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-theverge) · [Run locally · 离线试用](../../examples/gallery/README.md)

A reader saving a morning story wants to find it after the lead changes.

**Same action · 同一步操作**　`Refresh lead` → `New lead`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![The Verge · DESIGN.md](../../docs/gallery/theverge-design.png)](../../docs/gallery/theverge-design.png) | [![The Verge · DESIGN.md + UX.md](../../docs/gallery/theverge-design-ux.png)](../../docs/gallery/theverge-design-ux.png) |

Save by story ID and show the original time. Follow the story between the stream and the cover when the lead changes. 按文章 ID 收藏并显示原发布时间，切换头条后跟随文章在时间流和封面之间的位置变化。

### Try it · 试一试

**给参与者的任务**　收藏上午九点十八分的旧闻。头条更换后，怎样确定收藏没有被新头条替代？

**试走路径**　收藏九点十八分文章，刷新头条，找回收藏并还原旧版头条。

`Save 09:18 story` → `Refresh lead` → `Older lead`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Save 09:18 story` → `Saved · 09:18`　·　Undo / 返回　`Remove saved story`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L949) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/theverge.js#L31) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L190) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L110)

</details>

<!-- gallery:end -->

## Visual evidence

Heavy display lettering and an almost black canvas make headline scale a strong signal.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md?plain=1#L201) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md?plain=1#L99)

## Proposed interaction

Separate the lead story from a compact chronological stream with explicit times and read state.

## Trade-off

Applying headline scale to every item erases editorial hierarchy.

## Acceptance case

Return from an older item after the lead story changes. Restore the same feed entry.

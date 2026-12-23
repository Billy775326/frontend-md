# The Verge · Scan a technology news feed

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md)

**科技资讯速览** — 粗重标题突出头条，时间流紧凑排列，头条更新不打断旧文返回。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L949) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L186)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![The Verge · DESIGN.md](../../docs/gallery/theverge-design.png)](../../docs/gallery/theverge-design.png) | [![The Verge · DESIGN.md + UX.md](../../docs/gallery/theverge-design-ux.png)](../../docs/gallery/theverge-design-ux.png) |

Change the text size and keep the passage in view while checking references. 切换阅读字号，在正文旁查阅资料，保留阅读位置。

**Try · 试一试**　`Refresh lead` → `New lead`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-theverge)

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

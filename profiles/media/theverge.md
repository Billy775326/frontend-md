# The Verge · Scan a technology news feed

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md)

**科技资讯速览** — 粗重标题突出头条，时间流紧凑排列，头条更新不打断旧文返回。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Every story competes for the lead · 所有资讯都使用头条层级

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![The Verge · Every story competes for the lead](../../docs/gallery/theverge-before.png) | ![The Verge · Refresh lead](../../docs/gallery/theverge-ui.png) | ![The Verge · New lead](../../docs/gallery/theverge-ux.png) |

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

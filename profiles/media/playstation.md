# PlayStation · Check game edition contents

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/playstation/DESIGN.md)

**游戏版本内容核对** — 明暗章节间集中对齐平台和版本内容，切换平台解释不可用附加项。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L917) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L104)

[Task UX.md · 专属规范](../../ux/media/playstation/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L126)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![PlayStation · DESIGN.md](../../docs/gallery/playstation-design.png)](../../docs/gallery/playstation-design.png) | [![PlayStation · DESIGN.md + UX.md](../../docs/gallery/playstation-design-ux.png)](../../docs/gallery/playstation-design-ux.png) |

**UX.md**　`Edition differences` → `Expansion only`　·　Undo / 返回　`Full contents`

Let a buyer focus on edition differences. Preserve hardware selection and explain when the extra content cannot run. 比较版本时隐藏相同内容，切换旧主机后不能把不兼容扩展算成增值内容。

**Try · 试一试**　`Previous console` → `Expansion unavailable`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-playstation)

<!-- gallery:end -->

## Visual evidence

Black, white and saturated blue chapters separate atmosphere from product detail.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/playstation/DESIGN.md?plain=1#L412) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/playstation/DESIGN.md?plain=1#L469)

## Proposed interaction

Use one comparison chapter for platform, included content and upgrade conditions. Keep the chosen edition beside the next action.

## Trade-off

Separate trailers for each edition cannot expose content differences efficiently.

## Acceptance case

Change platform and confirm unavailable editions and their add-ons are explained.

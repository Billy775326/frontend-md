# Nintendo.com (2001) · Browse a retro media library

[All profiles](../README.md#retro) · [中文选型](../../docs/catalog.zh-CN.md#retro) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md)

**复古媒体库浏览** — 金属面板配琥珀色选中态和文字标识，减少动效时仍能用键盘切换。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1077) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/retro.js#L14)

[UX.md · 体验设计与取舍](../../ux/retro/nintendo-2001/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/retro.js#L15)

A visitor using a keyboard wants to locate the controller manual without playing a clip.

**给参与者的任务**　只使用键盘找到控制器设置说明。它有几页？切换到短片后如何确认所在栏目？

**试走路径**　打开文字菜单，切到手册，核对第七份说明的页数，再回到短片。

Both images follow **Manuals**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/retro.js#L13)　`Text menu` → `Manuals` → `Clips`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Nintendo.com (2001) · DESIGN.md](../../docs/gallery/nintendo-2001-design.png)](../../docs/gallery/nintendo-2001-design.png) | [![Nintendo.com (2001) · DESIGN.md + UX.md](../../docs/gallery/nintendo-2001-design-ux.png)](../../docs/gallery/nintendo-2001-design-ux.png) |

**UX.md**　`Text menu` → `Selected · Clips`　·　Undo / 返回　`Show artwork`

Use a quiet text mode for the console menu. Preserve the selected media, its item code and duration or page count when artwork is hidden. 切到纯文字菜单，保留当前媒体编号、时长或页数，不依赖动效辨认选中态。

**Try · 试一试**　`Manuals` → `Guide 07`

[UX.md · 14. Accessibility](../../UX.md#14-accessibility) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-nintendo-2001)

<!-- gallery:end -->

## Visual evidence

Beveled periwinkle panels and amber active markers evoke console navigation.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md?plain=1#L421) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md?plain=1#L489)

## Proposed interaction

Pair the illuminated section with a text label and visible focus. Offer direct links to categories without animation.

## Trade-off

A hover-driven animated console makes category changes inaccessible on touch.

## Acceptance case

Enable reduced motion and switch categories by keyboard. The active label and content stay synchronized.
